<template>
  <header class="clinic-header">
    <div class="logo-area">
      <div class="logo-placeholder">
        <i class="bi bi-hospital"></i>
      </div>
      <div>
        <h1>LOCAL CLINIC HEALTH</h1>
        <p>SYSTEM CLINIC | ADMIN PANEL</p>
      </div>
    </div>
  </header>
</template>

<style scoped>
.clinic-header {
  background: linear-gradient(135deg, #1a5f7a, #0e3b4a);
  color: white;
  padding: 1.2rem 2rem;
}
.logo-area {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.logo-placeholder {
  background: #ffd966;
  width: 65px;
  height: 65px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
}
</style>