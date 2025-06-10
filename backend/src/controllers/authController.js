import { AuthService } from '../services/auth/AuthService.js';
import { body, validationResult } from 'express-validator';

const authService = new AuthService();

// Validation rules
export const registerValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    })
];

export const loginValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

export const forgotPasswordValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email')
];

export const resetPasswordValidation = [
  body('token')
    .notEmpty()
    .withMessage('Reset token is required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error('Passwords do not match');
      }
      return true;
    })
];

// Controller functions
export const register = async (req, res, next) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email, password, confirmPassword } = req.body;
    
    const result = await authService.register(email, password, confirmPassword);
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please check your email for verification.',
      ...result
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email, password } = req.body;
    
    const result = await authService.login(email, password);
    
    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      success: false,
      error: error.message
    });
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    
    const result = await authService.refreshToken(refreshToken);
    
    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      success: false,
      error: error.message
    });
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body;
    
    const result = await authService.verifyEmail(token);
    
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { email } = req.body;
    
    const result = await authService.forgotPassword(email);
    
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { token, newPassword, confirmPassword } = req.body;
    
    const result = await authService.resetPassword(token, newPassword, confirmPassword);
    
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;
    
    const result = await authService.changePassword(
      req.user.id,
      currentPassword,
      newPassword,
      confirmPassword
    );
    
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const logout = async (req, res, next) => {
  try {
    // The refresh token should be sent in the body
    const { refreshToken } = req.body;
    
    const result = await authService.logout(refreshToken);
    
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = req.user;
    
    // Calculate usage info
    const usageLimits = { free: 3, premium: 10, ultra_premium: -1 };
    const currentUsage = user.usageTracking[0]?.generationCount || 0;
    const usageLimit = usageLimits[user.subscription?.tier] || 3;
    const usageRemaining = usageLimit === -1 ? -1 : Math.max(0, usageLimit - currentUsage);

    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        emailVerified: user.emailVerified,
        role: user.role,
        createdAt: user.createdAt,
        subscription: {
          tier: user.subscription?.tier || 'free',
          status: user.subscription?.status || 'active',
          currentPeriodStart: user.subscription?.currentPeriodStart,
          currentPeriodEnd: user.subscription?.currentPeriodEnd,
          usageRemaining
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Google OAuth handlers
export const googleAuthCallback = async (req, res) => {
  try {
    // User is already authenticated by Passport at this point
    const user = req.user;
    
    // Generate JWT tokens for the authenticated user
    const tokens = await authService.generateTokens(user);
    
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    
    // Check if user has an active subscription
    if (!user.subscription || user.subscription.status !== 'active') {
      // No subscription - redirect to subscription selection
      console.log(`🚨 Google OAuth user ${user.email} needs subscription - redirecting to pricing`);
      const redirectUrl = `${frontendUrl}/auth/subscription-required?token=${tokens.accessToken}&refreshToken=${tokens.refreshToken}&email=${encodeURIComponent(user.email)}&source=google`;
      return res.redirect(redirectUrl);
    }
    
    // Has active subscription - redirect to main app
    console.log(`✅ Google OAuth user ${user.email} has active ${user.subscription.tier} subscription`);
    const redirectUrl = `${frontendUrl}/auth/callback?token=${tokens.accessToken}&refreshToken=${tokens.refreshToken}`;
    
    res.redirect(redirectUrl);
  } catch (error) {
    console.error('Google auth callback error:', error);
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    res.redirect(`${frontendUrl}/auth/error?message=${encodeURIComponent(error.message)}`);
  }
};

export const googleAuthSuccess = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication failed'
      });
    }

    // Generate tokens for the Google-authenticated user
    const tokens = await authService.generateTokens(req.user);
    
    res.status(200).json({
      success: true,
      message: 'Google authentication successful',
      ...tokens,
      user: {
        id: req.user.id,
        email: req.user.email,
        emailVerified: req.user.emailVerified,
        role: req.user.role
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to complete Google authentication'
    });
  }
};