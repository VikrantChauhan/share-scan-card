# Share Scan - Authentication System

A complete authentication system built with Nuxt 3, featuring email/password authentication and Google OAuth integration.

## Features

- 🎨 **Modern Landing Page** - Beautiful welcome page with navigation
- 🔐 **Email/Password Authentication** - Secure signup and login
- 👤 **User Registration** - Full name, email, and password fields
- 🔑 **JWT Token Management** - Secure token-based authentication
- 🚀 **Google OAuth** - Integration ready for Google authentication
- 📱 **Responsive Design** - Works on all device sizes
- 🛡️ **Protected Routes** - Dashboard accessible only to authenticated users

## Project Structure

```
share-scan/
├── pages/
│   ├── index.vue          # Landing page
│   ├── login.vue          # Login page
│   ├── signup.vue         # Signup page
│   └── dashboard.vue      # Protected dashboard (post-login)
├── layouts/
│   ├── default.vue        # Default layout
│   └── auth.vue           # Authentication layout
├── composables/
│   └── useAuth.ts         # Authentication composable
├── server/
│   └── api/
│       └── auth/
│           ├── login.post.ts      # Login API endpoint
│           ├── signup.post.ts     # Signup API endpoint
│           └── google.post.ts     # Google OAuth API endpoint
├── assets/
│   └── styles/
│       └── main.css       # Global styles
├── nuxt.config.ts         # Nuxt configuration
├── package.json           # Dependencies
└── .env.example           # Example environment variables
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```env
JWT_SECRET=your-secret-key-change-this-in-production

# Google OAuth (Optional - for full Google authentication)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Pages Overview

### Landing Page (`/`)
- Welcome message
- Navigation to login/signup
- Call-to-action buttons
- Responsive header

### Login Page (`/login`)
- Email and password fields
- Google OAuth button (ready to integrate)
- Link to signup page
- Error handling and loading states

### Signup Page (`/signup`)
- Full name field
- Email field
- Password field with confirmation
- Password requirements display
- Google OAuth button (ready to integrate)
- Link to login page

### Dashboard (`/dashboard`)
- Protected route (redirects to login if not authenticated)
- User information display
- Welcome message with user's name
- Placeholder cards for future features
- Logout button

## Authentication Flow

1. **Sign Up**: User creates account with name, email, and password
2. **JWT Token**: Server generates JWT token upon successful registration
3. **Login**: User authenticates with email/password
4. **Token Storage**: JWT stored in localStorage for persistence
5. **Protected Routes**: Dashboard checks authentication status
6. **Logout**: Clears token and user data from localStorage

## API Endpoints

### POST `/api/auth/signup`
Register a new user

```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "user": {
    "id": "abc123",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### POST `/api/auth/login`
Login with existing account

```json
Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "user": {
    "id": "abc123",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### POST `/api/auth/google`
Authenticate with Google token

```json
Request:
{
  "token": "google-id-token"
}

Response:
{
  "user": {
    "id": "abc123",
    "name": "User Name",
    "email": "user@gmail.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## Authentication Composable

Use the `useAuth()` composable in any component:

```typescript
const { 
  user,                 // Current user object
  isAuthenticated,      // Boolean flag
  token,                // JWT token
  login,                // Login function
  signup,               // Signup function
  googleAuth,           // Google auth function
  logout,               // Logout function
  restoreAuth           // Restore auth from localStorage
} = useAuth()
```

## Google OAuth Setup

To enable full Google authentication:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Add authorized redirect URIs:
   - `http://localhost:3000/` (development)
   - Your production domain
6. Copy Client ID and Secret to `.env`
7. Install Google authentication library:
   ```bash
   npm install @react-oauth/google
   # or
   npm install @vue-oauth/google
   ```

## Important Notes

⚠️ **Development Only**
- Passwords are stored in plain text (not hashed)
- User data is stored in memory (not persisted)
- Google token verification is not fully implemented

For production, you should:
- Use bcrypt to hash passwords
- Implement a real database (MongoDB, PostgreSQL, etc.)
- Verify Google tokens with Google's servers
- Use HTTPS only
- Implement refresh tokens
- Add rate limiting
- Add email verification
- Add password recovery

## Build for Production

```bash
npm run build
npm run preview
```

## Troubleshooting

### "Login failed" error
- Check email and password are correct
- Ensure API endpoints are running
- Check browser console for detailed errors

### "Session not persisting"
- Clear localStorage in browser dev tools
- Check if localStorage is enabled
- Verify JWT_SECRET is set in `.env`

### Google Auth not working
- Verify Google Client ID is in `.env`
- Check Google OAuth library is installed
- Verify redirect URIs in Google Cloud Console

## Next Steps

1. Connect to a real database
2. Implement email verification
3. Add password reset functionality
4. Complete Google OAuth integration
5. Add user profile management
6. Implement role-based access control
7. Add two-factor authentication
8. Set up production server

## License

MIT
