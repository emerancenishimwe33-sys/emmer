<template>
  <div class="mt-4">
    <h4><i class="bi bi-hourglass-split"></i> Current Queue</h4>
    <table class="table table-bordered table-striped">
      <thead class="table-dark">
        <tr><th>Queue#</th><th>Name</th><th>National ID</th><th>Age</th><th>Symptoms</th><th>Type</th><th>Time</th></tr>
      </thead>
      <tbody>
        <tr v-for="patient in patientsList" :key="patient.id">
          <td><span class="badge bg-primary">{{ patient.queueNumber }}</span></td>
          <td>{{ patient.name }}</td>
          <td>{{ patient.nationalID }}</td>
          <td>{{ patient.age }}</td>
          <td>{{ patient.symptoms.join(', ') || 'None' }}</td>
          <td>{{ patient.patientType }}</td>
          <td>{{ patient.time }}</td>
        </tr>
        <tr v-if="patientsList.length === 0"><td colspan="7" class="text-center">No patients in queue</td></tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useClinicStore } from '../store/clinicStore'

const store = useClinicStore()
const patientsList = computed(() => store.patients)
</script>