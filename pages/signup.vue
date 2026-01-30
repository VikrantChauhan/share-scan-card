<template>
  <div class="signup-page">
    <div class="form-header">
      <h1>Create Account</h1>
      <p>Join Share Scan today</p>
    </div>

    <form @submit.prevent="handleSignup" class="signup-form">
      <div class="form-group">
        <label for="name">Full Name</label>
        <input
          v-model="name"
          type="text"
          id="name"
          placeholder="Enter your full name"
          required
          class="form-input"
        />
      </div>

      <div class="form-group">
        <label for="email">Email Address</label>
        <input
          v-model="email"
          type="email"
          id="email"
          placeholder="Enter your email"
          required
          class="form-input"
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input
          v-model="password"
          type="password"
          id="password"
          placeholder="Create a password"
          required
          minlength="6"
          class="form-input"
        />
        <p class="password-hint">Must be at least 6 characters</p>
      </div>

      <div class="form-group">
        <label for="confirm-password">Confirm Password</label>
        <input
          v-model="confirmPassword"
          type="password"
          id="confirm-password"
          placeholder="Confirm your password"
          required
          minlength="6"
          class="form-input"
        />
      </div>

      <button
        type="submit"
        :disabled="loading"
        class="btn-submit"
      >
        {{ loading ? 'Creating Account...' : 'Sign Up' }}
      </button>

      <div v-if="error" class="error-message">
        {{ error }}
      </div>

      <div v-if="success" class="success-message">
        Account created successfully! Redirecting...
      </div>
    </form>

    <div class="divider">Or sign up with</div>

    <button
      @click="handleGoogleSignup"
      :disabled="loading"
      class="btn-google"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      Sign up with Google
    </button>

    <div class="form-footer">
      <p>Already have an account? <NuxtLink to="/login">Sign in here</NuxtLink></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '~/composables/useAuth'

definePageMeta({
  layout: 'auth',
})

const { signup, googleAuth } = useAuth()
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const error = ref('')
const success = ref(false)

const handleSignup = async () => {
  error.value = ''
  success.value = false

  // Validation
  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
    error.value = 'All fields are required'
    return
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match'
    return
  }

  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters'
    return
  }

  loading.value = true

  try {
    await signup(name.value, email.value, password.value)
    success.value = true
    setTimeout(() => {
      navigateTo('/dashboard')
    }, 1500)
  } catch (err: any) {
    error.value = err.data?.message || 'Signup failed. Please try again.'
  } finally {
    loading.value = false
  }
}

const handleGoogleSignup = async () => {
  loading.value = true
  error.value = ''

  try {
    // In a real app, you would use @react-oauth/google or similar
    // For now, this is a placeholder
    console.log('Google signup clicked - integrate with Google OAuth')
    error.value = 'Google auth setup required - see console'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.signup-page {
  width: 100%;
}

.form-header {
  text-align: center;
  margin-bottom: 2rem;
}

.form-header h1 {
  font-size: 1.8rem;
  color: #333;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: #666;
  font-size: 0.95rem;
}

.signup-form {
  width: 100%;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 600;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.password-hint {
  margin-top: 0.25rem;
  font-size: 0.8rem;
  color: #999;
}

.btn-submit {
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error-message {
  margin-top: 1rem;
  padding: 0.75rem;
  background: #fee;
  color: #c33;
  border-radius: 4px;
  font-size: 0.9rem;
  text-align: center;
}

.success-message {
  margin-top: 1rem;
  padding: 0.75rem;
  background: #efe;
  color: #3c3;
  border-radius: 4px;
  font-size: 0.9rem;
  text-align: center;
}

.divider {
  margin: 2rem 0;
  text-align: center;
  color: #999;
  font-size: 0.9rem;
}

.btn-google {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  background: white;
  color: #333;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: background 0.2s;
}

.btn-google:hover:not(:disabled) {
  background: #f9f9f9;
}

.btn-google:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.form-footer {
  margin-top: 2rem;
  text-align: center;
  font-size: 0.95rem;
  color: #666;
}

.form-footer a {
  color: #667eea;
  font-weight: 600;
}

.form-footer a:hover {
  text-decoration: underline;
}
</style>
