<template>
  <div>
    <h4>📋 Patient Reports</h4>
    <p>Total Check-ins: {{ store.patients.length }}</p>
    <p>Symptom Statistics:</p>
    <ul>
      <li v-for="(count, symptom) in symptomStats" :key="symptom">{{ symptom }}: {{ count }} patient(s)</li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useClinicStore } from '../store/clinicStore'

const store = useClinicStore()
const symptomStats = computed(() => {
  const stats = {}
  store.patients.forEach(p => {
    p.symptoms.forEach(sym => { stats[sym] = (stats[sym] || 0) + 1 })
  })
  return stats
})
</script>