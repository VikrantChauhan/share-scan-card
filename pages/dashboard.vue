# Dashboard Page - Protected Route
# This is where authenticated users will be redirected after login

<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <h1>Dashboard</h1>
      <button @click="handleLogout" class="btn-logout">
        Logout
      </button>
    </header>

    <main class="dashboard-content">
      <div class="container">
        <div class="welcome-card">
          <h2>Welcome, {{ user?.name }}!</h2>
          <p>Email: {{ user?.email }}</p>
          <p class="success-message">You are successfully logged in to Share Scan</p>
        </div>

        <div class="info-cards">
          <div class="card">
            <h3>Your Account</h3>
            <p>Manage your profile and account settings</p>
          </div>
          <div class="card">
            <h3>Documents</h3>
            <p>Access and manage your scanned documents</p>
          </div>
          <div class="card">
            <h3>Settings</h3>
            <p>Configure your preferences</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

definePageMeta({
  layout: 'default',
})

const { user, logout } = useAuth()

const handleLogout = () => {
  logout()
  navigateTo('/')
}

// Restore auth state on mount
onMounted(() => {
  const authComposable = useAuth()
  authComposable.restoreAuth()

  // Redirect to login if not authenticated
  if (!authComposable.isAuthenticated.value) {
    navigateTo('/login')
  }
})
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f5f5;
}

.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dashboard-header h1 {
  margin: 0;
  font-size: 2rem;
}

.btn-logout {
  padding: 0.5rem 1.5rem;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.btn-logout:hover {
  transform: translateY(-2px);
}

.dashboard-content {
  padding: 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.welcome-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.welcome-card h2 {
  color: #333;
  margin-bottom: 0.5rem;
}

.welcome-card p {
  color: #666;
  margin: 0.5rem 0;
}

.success-message {
  margin-top: 1rem;
  padding: 0.75rem;
  background: #efe;
  color: #3c3;
  border-radius: 4px;
  font-weight: 500;
}

.info-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card h3 {
  color: #333;
  margin-bottom: 0.5rem;
}

.card p {
  color: #666;
  margin: 0;
  font-size: 0.95rem;
}
</style>
