<template>
  <div class="landing-page">
    <header class="header">
      <div class="container">
        <h1 class="logo">Share Scan</h1>
        <nav class="nav">
          <NuxtLink to="/login" class="nav-link">Login</NuxtLink>
          <NuxtLink to="/signup" class="nav-link btn-signup">Sign Up</NuxtLink>
        </nav>
      </div>
    </header>

    <main class="hero">
      <div class="container">
        <div class="hero-content">
          <h2>Welcome to Share Scan</h2>
          <p>A simple and secure way to share and scan your documents</p>
          <p class="subtitle">Get started today by creating an account or logging in</p>
          
          <div class="cta-buttons">
            <NuxtLink to="/login" class="btn btn-primary">Sign In</NuxtLink>
            <NuxtLink to="/signup" class="btn btn-secondary">Create Account</NuxtLink>
          </div>
        </div>
      </div>
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 Share Scan. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
})
</script>

<style scoped>
.landing-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.header {
  padding: 1.5rem 0;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.logo {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
}

header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  color: white;
  font-weight: 500;
  transition: opacity 0.3s;
}

.nav-link:hover {
  opacity: 0.8;
  text-decoration: none;
}

.btn-signup {
  padding: 0.5rem 1.5rem;
  background: white;
  color: #667eea;
  border-radius: 4px;
  font-weight: 600;
}

.hero {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
}

.hero-content {
  text-align: center;
  max-width: 600px;
}

.hero-content h2 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.hero-content p {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  opacity: 0.95;
}

.subtitle {
  font-size: 1rem;
  margin-bottom: 2rem;
  opacity: 0.85;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.btn {
  padding: 0.75rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 4px;
  transition: transform 0.2s, opacity 0.2s;
  display: inline-block;
}

.btn:hover {
  transform: translateY(-2px);
  text-decoration: none;
}

.btn-primary {
  background: white;
  color: #667eea;
}

.btn-primary:hover {
  opacity: 0.95;
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #667eea;
}

.footer {
  padding: 2rem 0;
  background: rgba(0, 0, 0, 0.15);
  text-align: center;
  font-size: 0.9rem;
  opacity: 0.9;
}

@media (max-width: 768px) {
  .hero-content h2 {
    font-size: 2rem;
  }

  .hero-content p {
    font-size: 1rem;
  }

  .cta-buttons {
    gap: 0.5rem;
  }

  .btn {
    padding: 0.6rem 1.2rem;
    font-size: 0.9rem;
  }

  .nav {
    gap: 1rem;
  }
}
</style>
