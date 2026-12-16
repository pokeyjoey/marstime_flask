<script setup>
// The Mars year drawn to scale: 12 months of unequal length, with a marker on
// one date. Decorative; the same facts are always given as text beside it.
import { computed } from 'vue'
import { months } from '../data/months.js'
import { SOLS_IN_YEAR } from '../lib/marsdate.js'

const props = defineProps({
  marsDate: { type: Object, required: true },
})

const position = computed(() => `${((props.marsDate.solOfYear - 0.5) / SOLS_IN_YEAR) * 100}%`)
</script>

<template>
  <div class="strip" aria-hidden="true">
    <div class="months">
      <div
        v-for="month in months"
        :key="month.name"
        class="month"
        :class="{ current: month.name === marsDate.month }"
        :style="{ flexGrow: month.sols }"
      >
        <span>{{ month.name.slice(0, 3) }}</span>
      </div>
    </div>
    <div class="marker" :style="{ left: position }"></div>
  </div>
</template>

<style scoped>
.strip {
  position: relative;
  padding-top: 0.5rem;
}

.months {
  display: flex;
  gap: 2px;
}

.month {
  flex: 1 1 0;
  min-width: 0;
  padding-top: 0.9rem;
  background: linear-gradient(var(--rust) 0 0.6rem, transparent 0.6rem);
  color: var(--butterscotch);
  font-size: 0.75rem;
  text-align: center;
}

.month.current {
  background: linear-gradient(var(--butterscotch) 0 0.6rem, transparent 0.6rem);
  color: var(--dust);
  font-weight: 600;
}

.marker {
  position: absolute;
  top: 0;
  width: 4px;
  height: 1.6rem;
  border-radius: 2px;
  background: var(--sunset-light);
  transform: translateX(-50%);
}

/* Twelve labels don't fit on a phone, so only the current month keeps its. */
@media (max-width: 34rem) {
  .month span {
    display: none;
  }

  .month.current span {
    display: flex;
    justify-content: center;
    white-space: nowrap;
  }
}
</style>
