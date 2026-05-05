<template>
  <nav class="side-nav">
    <button 
      v-for="item in menuItems" 
      :key="item.view"
      @click="navigate(item.view)"
      class="nav-btn"
      :class="{ active: currentView === item.view }"
    >
      <i :class="item.icon"></i> {{ item.label }}
    </button>
  </nav>
</template>

<script setup>
import { inject } from 'vue'

const menuItems = [
  { label: 'Dashboard', view: 'dashboard', icon: 'bi bi-speedometer2' },
  { label: 'Check-in', view: 'checkin', icon: 'bi bi-person-plus' },
  { label: 'Patients', view: 'patients', icon: 'bi bi-people' },
  { label: 'Queue', view: 'queue', icon: 'bi bi-list-ol' },
  { label: 'Reports', view: 'reports', icon: 'bi bi-file-text' }
]

const setView = inject('setView')
const currentView = inject('currentView')

const navigate = (view) => { setView(view) }
</script>

<style scoped>
.side-nav {
  background: #2c3e50;
  min-height: 80vh;
  padding: 1rem 0;
  border-radius: 0 1rem 1rem 0;
}
.nav-btn {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  width: 100%;
  background: transparent;
  border: none;
  color: white;
  padding: 0.8rem 1.5rem;
  transition: 0.2s;
  cursor: pointer;
}
.nav-btn:hover, .active {
  background: #1abc9c;
  color: #2c3e50;
}
</style>