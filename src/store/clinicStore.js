import { defineStore } from 'pinia'

export const useClinicStore = defineStore('clinic', {
  state: () => ({
    patients: [],
    queueCounter: 100
  }),
  
  getters: {
    getQueueList: (state) => state.patients,
    totalPatients: (state) => state.patients.length
  },
  
  actions: {
    getNextQueueNumber() {
      this.queueCounter += 1
      return this.queueCounter
    },
    
    addPatient(patient) {
      this.patients.push(patient)
      this.patients.sort((a, b) => a.queueNumber - b.queueNumber)
    },
    
    initializeMockData() {
      if (this.patients.length === 0) {
        this.patients.push({
          id: 1,
          queueNumber: 101,
          name: 'Alice Uwase',
          nationalID: '1234567890123456',
          age: 30,
          gender: 'Female',
          phone: '0788123456',
          symptoms: ['Fever', 'Cough'],
          patientType: 'new',
          time: '09:30 AM'
        })
        this.queueCounter = 101
      }
    }
  }
})