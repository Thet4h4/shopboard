<template>
  <div class="auth-layout">
    <div class="auth-container">
      <nuxt />
    </div>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
  padding: 24px;
}

.auth-container {
  width: 100%;
  max-width: 420px;
  margin: auto;
}
</style>