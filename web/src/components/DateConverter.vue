<script setup>
import { computed } from 'vue'
import YearStrip from './YearStrip.vue'
import { FIRST_DATE, getMarsDate, LAST_DATE } from '../lib/marsdate.js'
import { selectedDate } from '../lib/selectedDate.js'

const result = computed(() => {
  // The browser reports '' while the date is cleared or only partly typed.
  if (!selectedDate.value) return { message: 'Pick a date to convert it.' }
  try {
    return { marsDate: getMarsDate(selectedDate.value) }
  } catch (error) {
    return { message: error.message }
  }
})
</script>

<template>
  <section class="converter on-dark" aria-label="Date converter">
    <div class="fields">
      <div>
        <label for="earth-date">Earth date</label>
        <input
          id="earth-date"
          v-model="selectedDate"
          type="date"
          :min="FIRST_DATE"
          :max="LAST_DATE"
        >
      </div>
      <div class="result">
        <span class="result-label">Mars date</span>
        <output for="earth-date" :class="{ message: result.message }">
          {{ result.marsDate?.text ?? result.message }}
        </output>
      </div>
    </div>
    <YearStrip v-if="result.marsDate" :mars-date="result.marsDate" />
  </section>
</template>

<style scoped>
.converter {
  padding: clamp(1rem, 3vw, 1.75rem);
  border-radius: 8px;
  background: var(--iron);
  color: var(--butterscotch);
}

.fields {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2.5rem;
  margin-bottom: 1rem;
}

label,
.result-label {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.875rem;
}

input {
  height: 2.75rem;
  padding: 0 0.75rem;
  border: 1px solid var(--butterscotch);
  border-radius: 4px;
  background: transparent;
  color: var(--dust);
  color-scheme: dark;
  font: inherit;
}

output {
  display: flex;
  align-items: center;
  min-height: 2.75rem;
  color: var(--dust);
  font-family: var(--serif);
  font-size: clamp(1.6rem, 5vw, 2.25rem);
  line-height: 1.1;
}

output.message {
  font-family: var(--sans);
  font-size: 1rem;
}
</style>
