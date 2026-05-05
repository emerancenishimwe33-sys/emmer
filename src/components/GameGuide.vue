<template>
  <div class="card p-3 mt-3">
    <h5>🎮 NPC Digital Health Guide</h5>
    <p>{{ gameMessage }}</p>
    <button @click="moveNPC" class="btn btn-warning btn-sm">Move NPC (Loop Steps)</button>
    <button @click="resetGame" class="btn btn-secondary btn-sm ms-2">Reset Guide</button>
    <p class="mt-2">Movement Steps: 
      <span v-for="(step, idx) in movementLog" :key="idx" class="badge bg-info me-1">{{ step }}</span>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const movementLog = ref([])
const gameMessage = ref('NPC waiting at reception')

const moveNPC = () => {
  const steps = ['Reception', 'Waiting Room', 'Doctor Office', 'Pharmacy', 'Exit']
  movementLog.value = []
  for (let i = 0; i < steps.length; i++) {
    movementLog.value.push(steps[i])
  }
  gameMessage.value = `NPC moved through ${steps.length} zones - Health guide completed`
}

const resetGame = () => {
  movementLog.value = []
  gameMessage.value = 'NPC reset to start position'
}
</script>