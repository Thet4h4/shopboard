
<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-logo">A</div>
        <span>AdminPanel</span>
      </div>

      <nav class="navigation">
        <p class="nav-label">MENU</p>

        <nuxt-link to="/dashboard" class="nav-link">
          <span class="nav-icon">⌂</span>
          <span>Dashboard</span>
        </nuxt-link>

        <nuxt-link to="/products" class="nav-link">
          <span class="nav-icon">▦</span>
          <span>Products</span>
        </nuxt-link>
      </nav>

      <div class="sidebar-footer">
        <span class="status-dot"></span>
        <span>System Online</span>
      </div>
    </aside>

    <div class="main-area">
      <header class="topbar">
        <div class="page-heading">
          <h1>Admin Dashboard</h1>
          <p>Manage your store and products</p>
        </div>

        <div class="user-area">
          <div class="user-info">
            <span class="user-name">{{ userName }}</span>
            <span class="user-role">Administrator</span>
          </div>

          <button class="logout-button" @click="handleLogout">
            Sign Out
          </button>
        </div>
      </header>

      <main class="page-content">
        <nuxt />
      </main>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    userName() {
      const user = this.$store.state.auth.user

      if (!user) {
        return 'Administrator'
      }

      return user.firstName
        ? `${user.firstName} ${user.lastName || ''}`.trim()
        : user.username
    },
  },

  methods: {
    async handleLogout() {
      await this.$store.dispatch('auth/logout')
      this.$router.push('/login')
    },
  },
}
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
  display: flex;
  background: #f8fafc;
  color: #111827;
}

.sidebar {
  width: 250px;
  min-height: 100vh;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  padding: 28px 18px 20px;
  background: #111827;
  color: #ffffff;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 10px 36px;
  font-size: 18px;
  font-weight: 700;
}

.brand-logo {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #6366f1;
  font-size: 18px;
}

.nav-label {
  margin: 0 10px 12px;
  color: #9ca3af;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.navigation {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  color: #d1d5db;
  font-size: 14px;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}

.nav-link:hover,
.nav-link.nuxt-link-active {
  background: #374151;
  color: #ffffff;
}

.nav-icon {
  width: 20px;
  text-align: center;
  font-size: 18px;
}

.sidebar-footer {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: auto;
  padding: 16px 10px 0;
  color: #9ca3af;
  font-size: 12px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
}

.main-area {
  min-width: 0;
  flex: 1;
}

.topbar {
  min-height: 92px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 32px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
}

.page-heading h1 {
  margin: 0 0 5px;
  font-size: 20px;
  font-weight: 700;
}

.page-heading p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.user-area {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
}

.user-role {
  color: #6b7280;
  font-size: 11px;
}

.logout-button {
  padding: 9px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #ffffff;
  color: #374151;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.logout-button:hover {
  background: #f3f4f6;
}

.page-content {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 32px;
}

@media (max-width: 768px) {
  .admin-layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    min-height: auto;
    padding: 16px;
  }

  .brand {
    padding: 0 4px 16px;
  }

  .navigation {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .nav-label,
  .sidebar-footer {
    display: none;
  }

  .nav-link {
    padding: 10px;
  }

  .topbar {
    align-items: flex-start;
    flex-direction: column;
    padding: 20px 16px;
  }

  .user-area {
    width: 100%;
    justify-content: space-between;
  }

  .user-info {
    align-items: flex-start;
  }

  .page-content {
    padding: 20px 16px;
  }
}
</style>
