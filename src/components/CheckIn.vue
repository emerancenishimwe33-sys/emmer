<template>
  <div>
    <h1>📝 Patient Check-in</h1>
    <form @submit.prevent="checkIn">
      <input type="text" v-model="name" placeholder="Full Name" required>
      <button type="submit">Check-in</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'CheckIn',
  data() {
    return { name: '' }
  },
  methods: {
    checkIn() {
      alert('Patient ' + this.name + ' checked in!')
      this.name = ''
    }
  }
}
</script>