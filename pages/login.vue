
<template>
  <div class="login-card">
    <div class="login-header">
      <div class="logo">A</div>

      <h1>Welcome Back</h1>

      <p>Sign in to your account to continue</p>
    </div>

    <form @submit.prevent="handleLogin">

      <div class="form-group">
        <label for="username">Username</label>

        <input
          id="username"
          v-model.trim="username"
          type="text"
          placeholder="Enter your username"
          autocomplete="username"
          required
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>

        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="Enter your password"
          autocomplete="current-password"
          required
        />
      </div>

      <p v-if="error" class="error">
        {{ error }}
      </p>

      <p v-if="success" class="success">
        {{ success }}
      </p>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Signing in...' : 'Sign In' }}
      </button>

    </form>

    <p class="footer-text">
      Admin Dashboard
    </p>
  </div>
</template>

<script>
export default {
  layout: 'auth',

  data() {
    return {
      username: '',
      password: '',
      error: '',
      success: '',
      loading: false,
    }
  },

  methods: {
    async handleLogin() {
      this.error = ''
      this.success = ''
      this.loading = true

      try {
        await this.$store.dispatch('auth/login', {
          username: this.username,
          password: this.password,
        })

        this.success = 'Login successful!'

      } catch (error) {
        this.error =
          error.response &&
          error.response.data &&
          error.response.data.message
            ? error.response.data.message
            : 'Invalid username or password.'

      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.login-card {
  background: #ffffff;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.06);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  border-radius: 14px;
  background: #2563eb;
  color: #ffffff;
  font-size: 26px;
  font-weight: 800;
}

.login-header h1 {
  font-size: 26px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 8px;
}

.login-header p {
  color: #6b7280;
  font-size: 14px;
  margin: 0;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: #374151;
  font-size: 14px;
  font-weight: 600;
}

input {
  width: 100%;
  padding: 13px 14px;
  border: 1px solid #d1d5db;
  border-radius: 9px;
  outline: none;
  font-family: inherit;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

input::placeholder {
  color: #9ca3af;
}

input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

button {
  width: 100%;
  padding: 13px;
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 9px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover:not(:disabled) {
  background: #1d4ed8;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #dc2626;
  background: #fef2f2;
  padding: 10px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 16px;
}

.success {
  color: #15803d;
  background: #f0fdf4;
  padding: 10px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 16px;
}

.footer-text {
  text-align: center;
  color: #9ca3af;
  font-size: 12px;
  margin: 28px 0 0;
}
</style>
