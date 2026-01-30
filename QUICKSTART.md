# Quick Start Guide

## Getting Started in 5 Minutes

### 1. Install and Start Dev Server

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 📄 Pages You Can Visit

| Page | URL | Description |
|------|-----|-------------|
| **Landing** | `/` | Welcome page with signup/login links |
| **Sign Up** | `/signup` | Create new account |
| **Login** | `/login` | Sign in to existing account |
| **Dashboard** | `/dashboard` | Protected user dashboard |

---

## 🧪 Testing the App

### Test Signup
1. Go to `/signup`
2. Enter:
   - **Name**: John Doe
   - **Email**: john@example.com
   - **Password**: password123
   - **Confirm**: password123
3. Click "Sign Up"
4. You'll be redirected to `/dashboard`

### Test Login
1. Go to `/login`
2. Enter:
   - **Email**: john@example.com
   - **Password**: password123
3. Click "Sign In"
4. You'll be redirected to `/dashboard`

### Test Logout
1. On `/dashboard`, click "Logout"
2. You'll be redirected to `/`

---

## 🔐 How Authentication Works

### Storage
- User data: `localStorage['auth_user']`
- JWT Token: `localStorage['auth_token']`

### Composable
All pages use the `useAuth()` composable:

```typescript
import { useAuth } from '~/composables/useAuth'

const { user, isAuthenticated, login, logout } = useAuth()
```

---

## 🌐 Current Limitations

✅ **Working:**
- Email/password signup
- Email/password login
- Logout
- User session persistence
- Protected routes

❌ **Not Yet Implemented:**
- Real database (using in-memory storage)
- Password hashing (plain text in development)
- Google OAuth verification
- Email verification
- Password reset

---

## 📝 Environment Setup (Optional)

Create `.env` file:

```env
JWT_SECRET=your-secret-key-change-this
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

---

## 🎨 Styling

- **Colors**: Purple gradient (#667eea to #764ba2)
- **Responsive**: Mobile-first design
- **Global CSS**: `assets/styles/main.css`
- **Layouts**: 
  - `default.vue` - For landing/dashboard
  - `auth.vue` - For login/signup

---

## 📚 File Structure

```
Key files for authentication:

composables/useAuth.ts          ← Auth logic
server/api/auth/                ← API endpoints
  ├── login.post.ts
  ├── signup.post.ts
  └── google.post.ts

pages/
  ├── index.vue               ← Landing
  ├── login.vue
  ├── signup.vue
  └── dashboard.vue           ← Protected

layouts/
  ├── default.vue
  └── auth.vue
```

---

## 🚀 Build for Production

```bash
npm run build          # Build optimized version
npm run preview        # Preview production build locally
```

---

## ❓ Need Help?

See [SETUP.md](./SETUP.md) for detailed documentation on:
- Database integration
- Google OAuth setup
- API endpoint details
- Production deployment
- Troubleshooting

Happy coding! 🎉
