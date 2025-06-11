import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import redisClient from '../config/redis.js';

const ACCESS_TOKEN_EXPIRATION = process.env.JWT_ACCESS_TOKEN_EXPIRATION || '15m';
const REFRESH_TOKEN_EXPIRATION = process.env.JWT_REFRESH_TOKEN_EXPIRATION || '7d';

/**
 * Generates a new JWT access token.
 * @param {object} payload - The payload to include in the token (e.g., { userId, role }).
 * @returns {string} The generated access token.
 */
export const generateAccessToken = (payload) => {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) {
    throw new Error('JWT_ACCESS_SECRET is not defined in environment variables');
  }
  return jwt.sign(payload, secret, { expiresIn: ACCESS_TOKEN_EXPIRATION });
};

/**
 * Generates a new JWT refresh token.
 * @param {object} payload - The payload to include in the token (e.g., { userId }).
 * @returns {string} The generated refresh token.
 */
export const generateRefreshToken = (payload) => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new Error('JWT_REFRESH_SECRET is not defined in environment variables');
  }
  return jwt.sign(payload, secret, { expiresIn: REFRESH_TOKEN_EXPIRATION });
};

/**
 * Verifies a JWT token.
 * @param {string} token - The JWT token to verify.
 * @param {boolean} isRefreshToken - Whether the token is a refresh token.
 * @returns {object|null} The decoded payload if valid, otherwise null.
 */
export const verifyToken = (token, isRefreshToken = false) => {
  const secret = isRefreshToken 
    ? process.env.JWT_REFRESH_SECRET 
    : process.env.JWT_ACCESS_SECRET;
  
  if (!secret) {
    console.error(`JWT secret for ${isRefreshToken ? 'refresh' : 'access'} token is not defined.`);
    return null;
  }

  try {
    return jwt.verify(token, secret);
  } catch (error) {
    console.error('Token verification failed:', error.message);
    return null;
  }
};

/**
 * Blacklists a JWT token (typically a refresh token on logout).
 * @param {string} token - The token to blacklist.
 * @param {number} expiryInSeconds - The remaining expiry time of the token in seconds.
 * @returns {Promise<void>}
 */
export const blacklistToken = async (token) => {
  try {
    const decoded = jwt.decode(token);
    if (decoded && decoded.exp) {
      const expiryInSeconds = decoded.exp - Math.floor(Date.now() / 1000);
      if (expiryInSeconds > 0) {
        await redisClient.set(`blacklist:${token}`, 'true', 'EX', expiryInSeconds);
      }
    }
  } catch (error) {
    console.error('Failed to blacklist token:', error);
  }
};

/**
 * Checks if a token is blacklisted.
 * @param {string} token - The token to check.
 * @returns {Promise<boolean>} True if the token is blacklisted, otherwise false.
 */
export const isTokenBlacklisted = async (token) => {
  try {
    const result = await redisClient.get(`blacklist:${token}`);
    return result === 'true';
  } catch (error) {
    console.error('Failed to check token blacklist:', error);
    // Fail safe: assume not blacklisted if Redis fails
    return false;
  }
};

/**
 * Generates a secure, random token for email verification or password reset.
 * @returns {string} A random hex token.
 */
export const generateSecureRandomToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// Functions to maintain compatibility with original AuthService structure
export const generateEmailVerificationToken = generateSecureRandomToken;
export const generatePasswordResetToken = generateSecureRandomToken;

export default {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
  blacklistToken,
  isTokenBlacklisted,
  generateEmailVerificationToken,
  generatePasswordResetToken,
  ACCESS_TOKEN_EXPIRATION,
  REFRESH_TOKEN_EXPIRATION
}; 