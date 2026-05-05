<template>
  <div class="app">
    <!-- Sidebar -->
    <div class="sidebar">
      <div class="logo">
        <h1>🏥 LOCAL CLINIC HEALTH</h1>
        <h2>SYSTEM CLINIC | ADMIN PANEL</h2>
      </div>
      <button @click="currentPage = 'dashboard'" class="nav-btn">📊 Dashboard</button>
      <button @click="currentPage = 'checkin'" class="nav-btn">📝 Check-in</button>
      <button @click="currentPage = 'patients'" class="nav-btn">👥 Patients</button>
      <button @click="currentPage = 'queue'" class="nav-btn">⏳ Queue</button>
      <button @click="currentPage = 'reports'" class="nav-btn">📈 Reports</button>
    </div>

    <!-- Main Content -->
    <div class="content">
      <!-- Dashboard Page -->
      <div v-if="currentPage === 'dashboard'" class="page">
        <h1>🏠 DASHBOARD</h1>
        <div class="stats">
          <div class="stat-card">
            <h3>Total Patients</h3>
            <p>{{ patients.length }}</p>
          </div>
          <div class="stat-card">
            <h3>In Queue</h3>
            <p>{{ queue.length }}</p>
          </div>
          <div class="stat-card">
            <h3>Today's Revenue</h3>
            <p>350,000 RWF</p>
          </div>
        </div>
      </div>

      <!-- Check-in Page -->
      <div v-if="currentPage === 'checkin'" class="page">
        <h1>📝 PATIENT CHECK-IN</h1>
        <div class="form-card">
          <form @submit.prevent="addCheckin">
            <input type="text" v-model="checkinForm.name" placeholder="Full Name" required>
            <input type="date" v-model="checkinForm.dob" required>
            <select v-model="checkinForm.gender">
              <option>Male</option>
              <option>Female</option>
            </select>
            <input type="text" v-model="checkinForm.phone" placeholder="Phone Number">
            <input type="text" v-model="checkinForm.reason" placeholder="Reason for Visit">
            <select v-model="checkinForm.department">
              <option>OPD</option>
              <option>Maternity</option>
              <option>Pediatrics</option>
            </select>
            <button type="submit">✅ CHECK-IN</button>
          </form>
        </div>
        <h3>Recent Check-ins</h3>
        <ul>
          <li v-for="p in checkins" :key="p.id">
            <strong>{{ p.name }}</strong> - {{ p.reason }} at {{ p.time }}
          </li>
        </ul>
      </div>

      <!-- Patients Page -->
      <div v-if="currentPage === 'patients'" class="page">
        <h1>👥 PATIENTS REGISTRY</h1>
        <div class="form-card">
          <form @submit.prevent="addPatient">
            <input type="text" v-model="patientForm.name" placeholder="Full Name" required>
            <input type="date" v-model="patientForm.dob">
            <select v-model="patientForm.gender">
              <option>Male</option>
              <option>Female</option>
            </select>
            <input type="text" v-model="patientForm.phone" placeholder="Phone">
            <input type="text" v-model="patientForm.blood" placeholder="Blood Group">
            <button type="submit">💾 SAVE PATIENT</button>
          </form>
        </div>
        <input type="text" v-model="search" placeholder="🔍 Search patient..." class="search">
        <ul>
          <li v-for="p in filteredPatients" :key="p.id">
            <strong>{{ p.name }}</strong> ({{ p.gender }}) - {{ p.phone }}
            <button @click="deletePatient(p.id)" class="delete-btn">Delete</button>
          </li>
        </ul>
      </div>

      <!-- Queue Page -->
      <div v-if="currentPage === 'queue'" class="page">
        <h1>⏳ QUEUE SYSTEM</h1>
        <div class="form-card">
          <form @submit.prevent="addToQueue">
            <input type="text" v-model="queueForm.name" placeholder="Patient Name" required>
            <select v-model="queueForm.department">
              <option>OPD</option>
              <option>Maternity</option>
              <option>Pediatrics</option>
            </select>
            <button type="submit">➕ ADD TO QUEUE</button>
          </form>
        </div>
        <div class="current-patient">
          <h3>Now Serving:</h3>
          <p class="serving">{{ currentPatient || 'None' }}</p>
          <button @click="callNext" class="next-btn">⏩ CALL NEXT</button>
        </div>
        <h3>Waiting List</h3>
        <ul>
          <li v-for="(q, idx) in queue" :key="q.id">
            {{ q.number }} - {{ q.name }} ({{ q.department }})
          </li>
        </ul>
      </div>

      <!-- Reports Page -->
      <div v-if="currentPage === 'reports'" class="page">
        <h1>📈 REPORTS</h1>
        <div class="stats">
          <div class="stat-card">
            <h3>Total Patients</h3>
            <p>{{ patients.length }}</p>
          </div>
          <div class="stat-card">
            <h3>Total Check-ins</h3>
            <p>{{ checkins.length }}</p>
          </div>
          <div class="stat-card">
            <h3>Queue Count</h3>
            <p>{{ queue.length }}</p>
          </div>
        </div>
        <div class="report-table">
          <h3>Weekly Summary</h3>
          <table>
            <tr><th>Day</th><th>Patients</th></tr>
            <tr><td>Monday</td><td>12</td></tr>
            <tr><td>Tuesday</td><td>8</td></tr>
            <tr><td>Wednesday</td><td>10</td></tr>
            <tr><td>Thursday</td><td>15</td></tr>
            <tr><td>Friday</td><td>0</td></tr>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      currentPage: 'dashboard',
      search: '',
      checkinForm: { name: '', dob: '', gender: 'Male', phone: '', reason: '', department: 'OPD' },
      patientForm: { name: '', dob: '', gender: 'Male', phone: '', blood: '' },
      queueForm: { name: '', department: 'OPD' },
      checkins: [],
      patients: [],
      queue: [],
      currentPatient: null
    }
  },
  computed: {
    filteredPatients() {
      return this.patients.filter(p => p.name.toLowerCase().includes(this.search.toLowerCase()))
    }
  },
  mounted() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.checkins = JSON.parse(localStorage.getItem('checkins')) || []
      this.patients = JSON.parse(localStorage.getItem('patients')) || []
      this.queue = JSON.parse(localStorage.getItem('queue')) || []
    },
    saveCheckins() { localStorage.setItem('checkins', JSON.stringify(this.checkins)) },
    savePatients() { localStorage.setItem('patients', JSON.stringify(this.patients)) },
    saveQueue() { localStorage.setItem('queue', JSON.stringify(this.queue)) },
    
    addCheckin() {
      const patient = { id: Date.now(), ...this.checkinForm, time: new Date().toLocaleTimeString() }
      this.checkins.unshift(patient)
      this.saveCheckins()
      this.checkinForm = { name: '', dob: '', gender: 'Male', phone: '', reason: '', department: 'OPD' }
      this.loadData()
    },
    
    addPatient() {
      const patient = { id: Date.now(), ...this.patientForm }
      this.patients.push(patient)
      this.savePatients()
      this.patientForm = { name: '', dob: '', gender: 'Male', phone: '', blood: '' }
      this.loadData()
    },
    
    deletePatient(id) {
      this.patients = this.patients.filter(p => p.id !== id)
      this.savePatients()
      this.loadData()
    },
    
    addToQueue() {
      const number = 'Q' + String(this.queue.length + 1).padStart(3, '0')
      const patient = { id: Date.now(), number, ...this.queueForm }
      this.queue.push(patient)
      this.saveQueue()
      this.queueForm = { name: '', department: 'OPD' }
      this.loadData()
    },
    
    callNext() {
      if (this.queue.length === 0) return
      this.currentPatient = `${this.queue[0].number} - ${this.queue[0].name}`
      this.queue.shift()
      this.saveQueue()
      this.loadData()
    }
  }
}
</script>

<style scoped>
* { margin: 0; padding: 0; box-sizing: border-box; }

.app {
  display: flex;
  min-height: 100vh;
  font-family: Arial, sans-serif;
}

.sidebar {
  width: 280px;
  background: #2c3e50;
  color: white;
  padding: 20px;
  position: fixed;
  height: 100vh;
  overflow-y: auto;
}

.logo {
  text-align: center;
  margin-bottom: 30px;
}

.logo h1 { font-size: 18px; margin-bottom: 10px; }
.logo h2 { font-size: 14px; color: #1abc9c; }

.nav-btn {
  display: block;
  width: 100%;
  padding: 12px;
  margin: 8px 0;
  background: #34495e;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
  font-size: 16px;
}

.nav-btn:hover { background: #1abc9c; transform: translateX(5px); }

.content {
  margin-left: 280px;
  flex: 1;
  padding: 20px;
  background: #f0f2f5;
  min-height: 100vh;
}

.page { background: white; padding: 20px; border-radius: 12px; }

h1 { margin-bottom: 20px; color: #2c3e50; }

.stats { display: flex; gap: 20px; margin-bottom: 30px; }
.stat-card { background: #ecf0f1; padding: 20px; border-radius: 12px; flex: 1; text-align: center; }
.stat-card h3 { color: #7f8c8d; }
.stat-card p { font-size: 32px; font-weight: bold; color: #1abc9c; }

.form-card { background: #ecf0f1; padding: 20px; border-radius: 12px; margin-bottom: 20px; }
input, select { width: 100%; padding: 10px; margin: 8px 0; border: 1px solid #ddd; border-radius: 6px; }
button { background: #1abc9c; color: white; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; }
button:hover { background: #16a085; }

ul { list-style: none; }
li { background: #ecf0f1; padding: 10px; margin: 8px 0; border-radius: 6px; }
.delete-btn { background: #e74c3c; padding: 5px 10px; margin-left: 10px; }

.search { width: 100%; padding: 10px; margin-bottom: 20px; }

.current-patient { background: #ecf0f1; padding: 20px; border-radius: 12px; text-align: center; margin-bottom: 20px; }
.serving { font-size: 24px; color: #1abc9c; margin: 10px 0; }
.next-btn { background: #3498db; }

.report-table { margin-top: 20px; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px; border: 1px solid #ddd; text-align: center; }
th { background: #2c3e50; color: white; }
</style>