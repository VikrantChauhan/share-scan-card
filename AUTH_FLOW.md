# Authentication Flow Diagram

## User Registration Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SIGNUP FLOW                                   │
└─────────────────────────────────────────────────────────────────┘

User fills form                    Form validation
   ↓                                   ↓
[Name, Email, Password]         [Client-side checks]
   │                                   │
   └───────────────────┬───────────────┘
                       ↓
            Submit to /api/auth/signup
                       ↓
        ┌─────────────────────────────┐
        │   Server Validation          │
        │ - Check password length      │
        │ - Check email not exists     │
        │ - Create new user            │
        └─────────────────────────────┘
                       ↓
            Generate JWT Token
                       ↓
         Return user data + token
                       ↓
        ┌─────────────────────────────┐
        │   Client Side                │
        │ - Save token to localStorage │
        │ - Save user to localStorage  │
        │ - Update auth state          │
        └─────────────────────────────┘
                       ↓
           Redirect to /dashboard
```

---

## User Login Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    LOGIN FLOW                                    │
└─────────────────────────────────────────────────────────────────┘

User enters credentials
   ↓
[Email, Password]
   │
   ├─ Validation
   │  └─> All fields filled?
   │
   └─────→ Submit to /api/auth/login
             ↓
   ┌────────────────────────────────┐
   │   Server Side                   │
   │ 1. Find user by email          │
   │ 2. Check password match        │
   │ 3. Generate JWT token          │
   │ 4. Return user + token         │
   └────────────────────────────────┘
             ↓
      Success or Error?
      ↙           ↘
    ✓              ✗
   ↓               ↓
Save to       Show error
localStorage  message
   ↓
Set auth state
   ↓
Navigate to
/dashboard
```

---

## Protected Route Flow

```
┌─────────────────────────────────────────────────────────────────┐
│               PROTECTED ROUTE ACCESS                             │
└─────────────────────────────────────────────────────────────────┘

User navigates to /dashboard
        ↓
┌──────────────────────┐
│  Check localStorage  │
│ - auth_token exists? │
│ - auth_user exists?  │
└──────────────────────┘
        ↓
    Yes?
    ↙   ↘
  ✓      ✗
  │      │
  │      └─→ Redirect to /login
  │
  └─→ Show dashboard
      with user info
```

---

## Data Flow with Composable

```
┌────────────────────────────────────────────────────────────────┐
│              useAuth() Composable                              │
└────────────────────────────────────────────────────────────────┘

Component mounts
        ↓
useAuth() composable called
        ↓
State:
┌─────────────────────────────┐
│ user: User | null           │
│ token: string | null        │
│ isAuthenticated: boolean    │
└─────────────────────────────┘
        ↓
Methods available:
┌─────────────────────────────┐
│ • login(email, password)    │
│ • signup(name, email, pwd)  │
│ • googleAuth(token)         │
│ • logout()                  │
│ • restoreAuth()             │
└─────────────────────────────┘
        ↓
    Actions
    ↙     ↘     ↘     ↘
  login  signup google logout
   ↓      ↓      ↓      ↓
API call → Update state → Update localStorage
```

---

## Token Storage

```
┌─────────────────────────────────────────────────────────────────┐
│                  BROWSER LOCALSTORAGE                            │
└─────────────────────────────────────────────────────────────────┘

Key: auth_token
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Key: auth_user
Value: {
  "id": "abc123",
  "name": "John Doe",
  "email": "john@example.com"
}

Duration: Until logout or manual deletion
Refresh: On page reload, restored automatically
```

---

## API Endpoint Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                 API REQUEST FLOW                                │
└─────────────────────────────────────────────────────────────────┘

Frontend               Backend                Database
   │                     │                      │
   │  POST /api/auth/signup                   │
   ├────────────────────→│                      │
   │   {name, email, pwd}│  Create user        │
   │                     ├─────────────────→   │
   │                     │ ← User created ─┤
   │                     │  Generate token  │
   │  Response with token│                 │
   │← ────────────────── │                 │
   │  {user, token}      │                 │
   │                                          │
Save to localStorage
   │
   ├─ auth_token
   ├─ auth_user
   │
   ├─ All future requests include token in headers:
   │  Authorization: Bearer <token>
   │
   └─ Validate token on protected routes
```

---

## State Management Example

```javascript
// Before login
auth state:
{
  user: null,
  token: null,
  isAuthenticated: false
}

// After signup/login
auth state:
{
  user: {
    id: "abc123",
    name: "John Doe",
    email: "john@example.com"
  },
  token: "eyJhbGci...",
  isAuthenticated: true
}

// After logout
auth state:
{
  user: null,
  token: null,
  isAuthenticated: false
}
// localStorage also cleared
```

---

## Google OAuth Flow (Ready to Implement)

```
┌─────────────────────────────────────────────────────────────────┐
│            GOOGLE OAUTH FLOW (READY)                            │
└─────────────────────────────────────────────────────────────────┘

User clicks "Sign in with Google"
        ↓
Google OAuth Library opens consent screen
        ↓
User approves
        ↓
Google returns ID token
        ↓
Frontend sends token to /api/auth/google
        ↓
Server verifies token with Google servers
        ↓
Create or update user in database
        ↓
Generate JWT token
        ↓
Return user + token to frontend
        ↓
Same as email/password flow
(save to localStorage, redirect, etc.)
```

---

## Component Integration Example

```vue
<script setup>
import { useAuth } from '~/composables/useAuth'

const { user, isAuthenticated, login, logout } = useAuth()

const handleLogin = async () => {
  await login(email, password)
  // user and isAuthenticated automatically updated
}
</script>

<template>
  <div v-if="isAuthenticated">
    Welcome {{ user.name }}!
    <button @click="logout">Logout</button>
  </div>
  <div v-else>
    Please login
  </div>
</template>
```

---

## Security Layers

```
┌─────────────────────────────────────────────────────────────────┐
│           SECURITY IMPLEMENTATION                               │
└─────────────────────────────────────────────────────────────────┘

Frontend Level:
├─ Form validation
├─ Password confirmation
├─ Secure localStorage (not vulnerable to XSS in this setup)
└─ HTTPS required in production

Backend Level:
├─ Email/password validation
├─ JWT signing with secret
├─ Token expiration (7 days)
├─ Secure headers
└─ CORS configuration

Database Level (when implemented):
├─ Password hashing (bcrypt)
├─ SQL injection prevention
├─ Unique email constraints
└─ Audit logging
```

