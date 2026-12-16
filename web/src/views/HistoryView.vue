<script setup>
import DateConverter from '../components/DateConverter.vue'
import { greatDates } from '../data/history.js'
import { formatEarthDate, getMarsDate } from '../lib/marsdate.js'
import { selectedDate } from '../lib/selectedDate.js'

const rows = greatDates.map((row) => {
  const computed = getMarsDate(row.earthDate).text
  return { ...row, computed, differs: computed !== row.published }
})
</script>

<template>
  <div class="page stack">
    <header>
      <h1>Great Dates in Martian History</h1>
      <p class="lede">Choose an Earth date in the table to put it in the converter.</p>
    </header>

    <DateConverter class="converter" />

    <table>
      <thead>
        <tr>
          <th scope="col">Occasion</th>
          <th scope="col">Earth Date</th>
          <th scope="col">Mars Date</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.earthDate">
          <th scope="row">{{ row.occasion }}</th>
          <td>
            <button
              type="button"
              :aria-pressed="selectedDate === row.earthDate"
              @click="selectedDate = row.earthDate"
            >
              {{ formatEarthDate(row.earthDate) }}
            </button>
          </td>
          <td v-if="row.differs">
            <div>{{ row.published }} <small>published</small></div>
            <div>{{ row.computed }} <small>computed</small></div>
          </td>
          <td v-else>{{ row.published }}</td>
        </tr>
      </tbody>
    </table>

    <section class="note">
      <h2>Why some dates differ by a sol</h2>
      <p>
        The article suggests a shortcut for finding the day of the year: count 30.4 days for each
        full month. This site counts the actual days. For 15 July 1965 the shortcut gives day 197.4,
        but it was day 196. That is enough to tip four of the nine dates into the next sol. Using the
        shortcut reproduces every published date.
      </p>
    </section>

    <p class="next"><RouterLink to="/areogator">Next: The Mars Areogator</RouterLink></p>
  </div>
</template>

<style scoped>
/* Keeps the result in view while choosing dates further down the table. */
@media (min-height: 36rem) {
  .converter {
    position: sticky;
    top: 0;
    z-index: 1;
  }
}

/* On a phone, leave more of the table showing under the converter. */
@media (max-width: 34rem) {
  .converter :deep(.strip) {
    display: none;
  }

  .converter :deep(.fields) {
    gap: 0.75rem 1.25rem;
    margin-bottom: 0;
  }
}

button {
  /* Keyboard focus must not land underneath the pinned converter. */
  scroll-margin-top: 13rem;
  margin: -0.35rem 0 -0.35rem -0.5rem;
  padding: 0.35rem 0.5rem;
  border: 0;
  border-radius: 4px;
  background: none;
  color: var(--sunset);
  font: inherit;
  text-align: left;
  text-decoration: underline;
  text-underline-offset: 0.15em;
  cursor: pointer;
}

button:hover {
  background: var(--dust-deep);
}

button[aria-pressed='true'] {
  background: var(--sunset);
  color: var(--dust);
}

small {
  color: var(--ink-soft);
  font-size: 0.875em;
}

.note p {
  margin-top: 0.75rem;
  max-width: var(--measure);
}
</style>
