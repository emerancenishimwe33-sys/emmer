<template>
  <div class="card p-3">
    <h3><i class="bi bi-clipboard-check"></i> Patient Check-in</h3>
    <form @submit.prevent="submitCheckIn">
      <div class="mb-2">
        <label>Full Name:</label>
        <input v-model="formData.name" type="text" class="form-control" required />
      </div>
      <div class="mb-2">
        <label>National ID (16 digits):</label>
        <input v-model="formData.nationalID" type="text" class="form-control" placeholder="1234567890123456" />
      </div>
      <div class="mb-2">
        <label>Age:</label>
        <input v-model="formData.age" type="number" class="form-control" required />
      </div>
      <div class="mb-2">
        <label>Gender:</label>
        <select v-model="formData.gender" class="form-control">
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
      </div>
      <div class="mb-2">
        <label>Phone:</label>
        <input v-model="formData.phone" class="form-control" />
      </div>
      <div class="mb-2">
        <label>Symptoms:</label><br />
        <div v-for="symptom in symptomOptions" :key="symptom" class="form-check">
          <input type="checkbox" v-model="formData.symptoms" :value="symptom" class="form-check-input" />
          <label class="form-check-label">{{ symptom }}</label>
        </div>
      </div>
      <div class="mb-3">
        <label><input type="radio" value="new" v-model="formData.patientType" /> New Patient</label>
        <label class="ms-3"><input type="radio" value="returning" v-model="formData.patientType" /> Returning Patient</label>
      </div>
      <button type="submit" class="btn btn-success">SUBMIT CHECK-IN</button>
      <button type="button" @click="cancelForm" class="btn btn-secondary ms-2">Cancel</button>
    </form>
    <div v-if="successMsg" class="alert alert-success mt-3">✅ {{ successMsg }} Queue #{{ lastQueueNumber }}</div>
    <div v-if="errorMsg" class="alert alert-danger mt-3">❌ {{ errorMsg }}</div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useClinicStore } from '../store/clinicStore'

const store = useClinicStore()
const formData = reactive({
  name: '', nationalID: '', age: '', gender: 'Male', phone: '', symptoms: [], patientType: 'new'
})
const symptomOptions = ['Fever', 'Cough', 'Headache', 'Fatigue']
const successMsg = ref('')
const errorMsg = ref('')
const lastQueueNumber = ref(null)

const submitCheckIn = () => {
  if (!formData.name) {
    errorMsg.value = 'Name is required'
    return
  }
  if (!formData.nationalID || !/^\d{16}$/.test(formData.nationalID)) {
    errorMsg.value = 'National ID must be exactly 16 digits'
    return
  }
  if (!formData.age) {
    errorMsg.value = 'Age is required'
    return
  }
  
  errorMsg.value = ''
  
  const newPatient = {
    id: Date.now(),
    name: formData.name,
    nationalID: formData.nationalID,
    age: formData.age,
    gender: formData.gender,
    phone: formData.phone,
    symptoms: [...formData.symptoms],
    patientType: formData.patientType,
    queueNumber: store.getNextQueueNumber(),
    time: new Date().toLocaleTimeString()
  }
  
  store.addPatient(newPatient)
  lastQueueNumber.value = newPatient.queueNumber
  successMsg.value = 'Patient checked in successfully!'
  
  formData.name = ''
  formData.nationalID = ''
  formData.age = ''
  formData.phone = ''
  formData.symptoms = []
  
  setTimeout(() => { successMsg.value = '' }, 3000)
}

const cancelForm = () => {
  formData.name = ''
  formData.nationalID = ''
  formData.age = ''
  formData.phone = ''
  formData.symptoms = []
  errorMsg.value = ''
}
</script>