import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { PrismaClient } from '@prisma/client';
import { AuthService } from '../services/auth/AuthService.js';

const prisma = new PrismaClient();
const authService = new AuthService();

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        emailVerified: true,
        role: true
      }
    });
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// Google OAuth Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: "your-google-client-id-here", // process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/auth/google/callback',
      passReqToCallback: true
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        // Extract user data from Google profile
        const email = profile.emails?.[0]?.value;
        const googleId = profile.id;
        const displayName = profile.displayName;
        const profilePicture = profile.photos?.[0]?.value;

        if (!email) {
          return done(new Error('No email found in Google profile'), null);
        }

        // Check if user exists
        let user = await prisma.user.findUnique({
          where: { email },
          include: {
            subscription: true
          }
        });

        if (user) {
          // User exists, update Google-specific fields if needed
          user = await prisma.user.update({
            where: { id: user.id },
            data: {
              emailVerified: true, // Google accounts are pre-verified
              // Store Google ID in a JSON field or create a separate table
              // For now, we'll just ensure the user is verified
            },
            include: {
              subscription: true
            }
          });
        } else {
          // Create new user from Google profile WITHOUT subscription
          // They will be redirected to subscription selection
          user = await prisma.user.create({
            data: {
              email,
              emailVerified: true, // Google accounts are pre-verified
              // Generate a random password hash for Google users
              // They won't use it but it's required by the schema
              passwordHash: await authService.hashPassword(
                `google_${googleId}_${Date.now()}_${Math.random()}`
              ),
              role: 'user'
              // NO AUTOMATIC SUBSCRIPTION - User must select and pay
            },
            include: {
              subscription: true
            }
          });

          console.log(`✅ New user created via Google OAuth: ${email} - NEEDS SUBSCRIPTION`);
        }

        return done(null, user);
      } catch (error) {
        console.error('❌ Google OAuth error:', error);
        return done(error, null);
      }
    }
  )
);

export default passport; 