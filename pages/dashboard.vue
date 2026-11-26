<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    <p>Welcome to your admin panel.</p>
  </div>
</template>

<script>
export default {
  middleware: 'auth',
}
</script>

<style scoped>
.dashboard {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
}

h1 {
  margin: 0 0 12px;
  color: #111827;
  font-size: 28px;
}

p {
  color: #6b7280;
}
</style>