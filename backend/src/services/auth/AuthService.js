import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
  isTokenBlacklisted,
  blacklistToken,
  generateEmailVerificationToken,
  generatePasswordResetToken,
} from '../../lib/jwt.js'; // Use new JWT library
import redisClient from '../../config/redis.js'; // Use new Redis config
import { emailService } from '../email/EmailService.js';

const prisma = new PrismaClient();

export class AuthService {
  async register(email, password, confirmPassword) {
    // Validate input
    if (!email || !password || !confirmPassword) {
      throw new Error('All fields are required');
    }

    if (password !== confirmPassword) {
      throw new Error('Passwords do not match');
    }

    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Create user and subscription in transaction
    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: email.toLowerCase(),
          passwordHash,
          role: 'user'
        }
      });

      // Create free subscription
      await tx.subscription.create({
        data: {
          userId: user.id,
          tier: 'free',
          status: 'active',
          currentPeriodStart: new Date(),
          currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year
        }
      });

      // Initialize usage tracking for current month
      const currentMonth = new Date().toISOString().slice(0, 7);
      await tx.usageTracking.create({
        data: {
          userId: user.id,
          monthYear: currentMonth,
          generationCount: 0
        }
      });

      return user;
    });

    // Generate email verification token
    const verificationToken = generateEmailVerificationToken();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await prisma.emailVerificationToken.create({
      data: {
        userId: result.id,
        token: verificationToken,
        expiresAt
      }
    });

    // Send verification email
    try {
      await emailService.sendVerificationEmail(result.email, verificationToken);
    } catch (emailError) {
      console.error(`Failed to send verification email to ${result.email}:`, emailError);
      // We don't want to fail the whole registration if the email fails.
      // The user can request a new verification email later.
    }

    return {
      user: {
        id: result.id,
        email: result.email,
        emailVerified: result.emailVerified,
        role: result.role
      },
      verificationToken,
      requiresEmailVerification: true
    };
  }

  async login(email, password) {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Find user with subscription and usage data
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: {
        subscription: true,
        usageTracking: {
          where: {
            monthYear: new Date().toISOString().slice(0, 7)
          }
        }
      }
    });

    if (!user || user.deletedAt) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    // Generate tokens using the new service
    const { accessToken, refreshToken } = this.generateTokens(user);

    // Calculate usage remaining
    const usageLimits = { free: 3, premium: 10, ultra_premium: -1 };
    const currentUsage = user.usageTracking[0]?.generationCount || 0;
    const usageLimit = usageLimits[user.subscription?.tier] || 3;
    const usageRemaining = usageLimit === -1 ? -1 : Math.max(0, usageLimit - currentUsage);

    return {
      success: true,
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        emailVerified: user.emailVerified,
        role: user.role,
        subscription: {
          tier: user.subscription?.tier || 'free',
          status: user.subscription?.status || 'active',
          usageRemaining
        }
      }
    };
  }

  async refreshToken(token) {
    if (!token) {
      throw new Error('Refresh token is required');
    }

    // Check if token is blacklisted
    if (await isTokenBlacklisted(token)) {
      throw new Error('Invalid refresh token (blacklisted)');
    }

    // Verify the refresh token
    const decoded = verifyToken(token, true); // `true` for refresh token
    if (!decoded) {
      throw new Error('Invalid or expired refresh token');
    }
    
    // Verify user still exists
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    });

    if (!user || user.deletedAt) {
      throw new Error('User not found');
    }
    
    // Blacklist the old refresh token to prevent reuse
    await blacklistToken(token);

    // Generate new tokens
    const { accessToken, refreshToken: newRefreshToken } = this.generateTokens(user);
    
    return {
      success: true,
      accessToken,
      refreshToken: newRefreshToken
    };
  }

  async logout(refreshToken) {
    if (!refreshToken) {
      // If no refresh token is provided, we can't blacklist it.
      // The client should still clear its tokens.
      return { success: true, message: 'Logged out. Client should clear tokens.' };
    }
    
    await blacklistToken(refreshToken);
    
    return { success: true, message: 'Successfully logged out and invalidated token.' };
  }

  async verifyEmail(token) {
    if (!token) {
      throw new Error('Verification token is required');
    }

    // Find token in database
    const verificationToken = await prisma.emailVerificationToken.findUnique({
      where: { token },
      include: { user: true }
    });

    if (!verificationToken) {
      throw new Error('Invalid verification token');
    }

    if (verificationToken.used) {
      throw new Error('Verification token already used');
    }

    if (verificationToken.expiresAt < new Date()) {
      throw new Error('Verification token expired');
    }

    // Update user and mark token as used
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: verificationToken.userId },
        data: { emailVerified: true }
      });

      await tx.emailVerificationToken.update({
        where: { id: verificationToken.id },
        data: { used: true }
      });
    });

    return {
      success: true,
      message: 'Email verified successfully'
    };
  }

  async forgotPassword(email) {
    if (!email) {
      throw new Error('Email is required');
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });

    if (!user || user.deletedAt) {
      // Don't reveal if user exists or not for security
      return {
        success: true,
        message: 'If an account with that email exists, we have sent a password reset link'
      };
    }

    // Generate password reset token
    const resetToken = generatePasswordResetToken();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        token: resetToken,
        expiresAt
      }
    });

    // Send password reset email
    try {
      await emailService.sendPasswordResetEmail(user.email, resetToken);
    } catch (emailError) {
      console.error(`Failed to send password reset email to ${user.email}:`, emailError);
    }

    return {
      success: true,
      message: 'If an account with that email exists, we have sent a password reset link',
      resetToken // In real app, this would be sent via email
    };
  }

  async resetPassword(token, newPassword, confirmPassword) {
    if (!token || !newPassword || !confirmPassword) {
      throw new Error('All fields are required');
    }

    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match');
    }

    if (newPassword.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }

    // Find reset token
    const resetToken = await prisma.passwordResetToken.findUnique({
      where: { token },
      include: { user: true }
    });

    if (!resetToken) {
      throw new Error('Invalid reset token');
    }

    if (resetToken.used) {
      throw new Error('Reset token already used');
    }

    if (resetToken.expiresAt < new Date()) {
      throw new Error('Reset token expired');
    }

    // Hash new password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(newPassword, saltRounds);

    // Update password and mark token as used
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: resetToken.userId },
        data: { passwordHash }
      });

      await tx.passwordResetToken.update({
        where: { id: resetToken.id },
        data: { used: true }
      });
    });

    return {
      success: true,
      message: 'Password reset successfully'
    };
  }

  async changePassword(userId, currentPassword, newPassword, confirmPassword) {
    if (!currentPassword || !newPassword || !confirmPassword) {
      throw new Error('All fields are required');
    }

    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match');
    }

    if (newPassword.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }

    // Get user
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isValidPassword) {
      throw new Error('Current password is incorrect');
    }

    // Hash new password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash }
    });

    return {
      success: true,
      message: 'Password changed successfully'
    };
  }

  // Helper method for password hashing (used by Google OAuth)
  async hashPassword(password) {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }

  // Helper method to generate tokens (used by Google OAuth & login)
  generateTokens(user) {
    const payload = { userId: user.id, role: user.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken({ userId: user.id });
    
    return { accessToken, refreshToken };
  }
}