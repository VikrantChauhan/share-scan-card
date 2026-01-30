import { ref, computed } from 'vue'

interface User {
  id?: string
  email: string
  name?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

const authState = ref<AuthState>({
  user: null,
  token: null,
  isAuthenticated: false,
})

export const useAuth = () => {
  const user = computed(() => authState.value.user)
  const isAuthenticated = computed(() => authState.value.isAuthenticated)
  const token = computed(() => authState.value.token)

  const setAuth = (newUser: User | null, newToken: string | null) => {
    authState.value.user = newUser
    authState.value.token = newToken
    authState.value.isAuthenticated = !!newToken
    if (process.client) {
      if (newToken) {
        localStorage.setItem('auth_token', newToken)
        localStorage.setItem('auth_user', JSON.stringify(newUser))
      } else {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
      }
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const response = await $fetch('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      setAuth(response.user, response.token)
      return response
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    }
  }

  const signup = async (name: string, email: string, password: string) => {
    try {
      const response = await $fetch('/api/auth/signup', {
        method: 'POST',
        body: { name, email, password },
      })
      setAuth(response.user, response.token)
      return response
    } catch (error) {
      console.error('Signup failed:', error)
      throw error
    }
  }

  const googleAuth = async (token: string) => {
    try {
      const response = await $fetch('/api/auth/google', {
        method: 'POST',
        body: { token },
      })
      setAuth(response.user, response.token)
      return response
    } catch (error) {
      console.error('Google auth failed:', error)
      throw error
    }
  }

  const logout = () => {
    setAuth(null, null)
  }

  const restoreAuth = () => {
    if (process.client) {
      const savedToken = localStorage.getItem('auth_token')
      const savedUser = localStorage.getItem('auth_user')
      if (savedToken && savedUser) {
        try {
          authState.value.token = savedToken
          authState.value.user = JSON.parse(savedUser)
          authState.value.isAuthenticated = true
        } catch (error) {
          logout()
        }
      }
    }
  }

  return {
    user,
    isAuthenticated,
    token,
    login,
    signup,
    googleAuth,
    logout,
    restoreAuth,
  }
}
