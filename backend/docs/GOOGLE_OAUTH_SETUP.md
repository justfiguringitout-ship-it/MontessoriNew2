# Google OAuth Setup Guide

## Overview

This guide explains how to set up Google OAuth 2.0 authentication for the Montessori Platform.

## Prerequisites

1. A Google account
2. Access to Google Cloud Console
3. Backend server running

## Setup Steps

### 1. Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. If prompted, configure the OAuth consent screen:
   - Choose **External** user type
   - Fill in required fields:
     - App name: "Montessori Activities Platform"
     - User support email: Your email
     - Developer contact: Your email
   - Add scopes: `email` and `profile`
   - Add test users if in development

### 2. Configure OAuth Client

1. Application type: **Web application**
2. Name: "Montessori Platform Web Client"
3. Authorized JavaScript origins:
   ```
   http://localhost:3000
   http://localhost:5000
   ```
4. Authorized redirect URIs:
   ```
   http://localhost:5000/api/auth/google/callback
   ```
5. Click **Create**
6. Save the **Client ID** and **Client Secret**

### 3. Update Environment Variables

Add these variables to your `.env` file:

```env
# Google OAuth
GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:5000/api/auth/google/callback"

# Session Secret (generate a random string)
SESSION_SECRET="your-super-secret-session-key-change-in-production"
```

Generate a secure session secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 4. Production Configuration

For production deployment:

1. Update authorized origins:
   ```
   https://yourdomain.com
   https://api.yourdomain.com
   ```

2. Update redirect URIs:
   ```
   https://api.yourdomain.com/api/auth/google/callback
   ```

3. Update environment variables:
   ```env
   GOOGLE_CALLBACK_URL="https://api.yourdomain.com/api/auth/google/callback"
   FRONTEND_URL="https://yourdomain.com"
   ```

## Testing Google OAuth

### 1. Start the Backend Server
```bash
cd backend
npm run dev
```

### 2. Test OAuth Flow

Visit: `http://localhost:5000/api/auth/google`

This should:
1. Redirect to Google sign-in
2. Ask for permissions (email, profile)
3. Redirect back to your callback URL
4. Generate JWT tokens

### 3. Frontend Integration

The callback redirects to:
```
http://localhost:3000/auth/callback?token=ACCESS_TOKEN&refreshToken=REFRESH_TOKEN
```

Your frontend should:
1. Extract tokens from URL parameters
2. Store them securely (httpOnly cookies recommended)
3. Redirect to dashboard or home page

## API Endpoints

### Initiate Google OAuth
```
GET /api/auth/google
```
Redirects to Google sign-in page.

### OAuth Callback (Web)
```
GET /api/auth/google/callback
```
Handles Google's redirect, generates tokens, redirects to frontend.

### OAuth Success (API/Mobile)
```
GET /api/auth/google/success
```
Returns JSON response with tokens (for mobile apps or API clients).

## Security Considerations

1. **Never commit** real credentials to version control
2. Use **HTTPS** in production
3. Implement **CSRF protection** for OAuth flows
4. Store tokens in **httpOnly cookies**
5. Implement **token rotation** for refresh tokens
6. Add **rate limiting** to OAuth endpoints

## Troubleshooting

### Common Issues

1. **"Redirect URI mismatch"**
   - Ensure the callback URL exactly matches in Google Console
   - Check for trailing slashes
   - Verify protocol (http vs https)

2. **"Invalid client"**
   - Double-check CLIENT_ID and CLIENT_SECRET
   - Ensure no extra spaces in environment variables

3. **Session errors**
   - Verify SESSION_SECRET is set
   - Check Redis connection if using Redis for sessions

4. **Token generation fails**
   - Ensure JWT secrets are configured
   - Check database connection

## Database Schema

Google OAuth users are stored in the same `users` table with:
- `email`: From Google profile
- `emailVerified`: Always `true` for Google users
- `passwordHash`: Random generated (not used for Google auth)
- Default `free` subscription tier

## Next Steps

1. Implement frontend OAuth handling
2. Add profile picture storage
3. Implement account linking (connect existing account)
4. Add other OAuth providers (Facebook, Apple)
5. Implement OAuth token refresh mechanism

---

*Last Updated: December 2024* 