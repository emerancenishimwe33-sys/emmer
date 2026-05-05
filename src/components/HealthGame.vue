<template>
  <div class="game-container">
    <h1>🎮 Health Guide Quiz Game</h1>
    <p>Test your health knowledge! Answer questions to earn points.</p>

    <div class="score">🏆 Score: {{ score }} / {{ questions.length }}</div>

    <div class="question-card" v-if="!finished">
      <h3>Question {{ currentIndex + 1 }} of {{ questions.length }}</h3>
      <p style="font-size: 18px; margin: 20px 0;">{{ questions[currentIndex].question }}</p>
      
      <button v-for="(opt, idx) in questions[currentIndex].options" :key="idx"
        class="option-btn" @click="checkAnswer(idx)">
        {{ opt }}
      </button>
    </div>

    <div class="question-card" v-else>
      <h2>🎉 Game Complete!</h2>
      <p style="font-size: 24px;">Your Score: {{ score }} / {{ questions.length }}</p>
      <p v-if="score === questions.length" style="color: #1abc9c;">🏅 Perfect! You're a Health Expert!</p>
      <p v-else-if="score >= 3" style="color: #f39c12;">👍 Good job! Keep learning about health!</p>
      <p v-else>📚 Try again to learn more about health!</p>
      <button @click="restartGame">🔄 Play Again</button>
    </div>

    <div style="margin-top: 20px; text-align: center;">
      <p>💡 Health Tip: "Prevention is better than cure. Always wash your hands!"</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      score: 0,
      currentIndex: 0,
      finished: false,
      questions: [
        {
          question: "How many hours of sleep should an adult get per night?",
          options: ["4-5 hours", "6-7 hours", "7-9 hours", "10-12 hours"],
          correct: 2
        },
        {
          question: "How many glasses of water should you drink daily?",
          options: ["2-3 glasses", "4-5 glasses", "6-8 glasses", "10-12 glasses"],
          correct: 2
        },
        {
          question: "What is the main cause of a common cold?",
          options: ["Bacteria", "Virus", "Allergies", "Cold weather"],
          correct: 1
        },
        {
          question: "Which food is best for your immune system?",
          options: ["Candy", "Fruits & Vegetables", "Fried food", "Soda"],
          correct: 1
        },
        {
          question: "How often should you exercise?",
          options: ["Never", "Once a week", "30 mins daily", "Once a month"],
          correct: 2
        }
      ]
    }
  },
  methods: {
    checkAnswer(selected) {
      if (selected === this.questions[this.currentIndex].correct) {
        this.score++
      }
      
      if (this.currentIndex + 1 < this.questions.length) {
        this.currentIndex++
      } else {
        this.finished = true
      }
    },
    restartGame() {
      this.score = 0
      this.currentIndex = 0
      this.finished = false
    }
  }
}
</script>