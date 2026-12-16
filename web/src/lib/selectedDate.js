import { ref } from 'vue'
import { todayIso } from './marsdate.js'

// The converter's Earth date. Shared, so a date picked on the History page is
// still there on the Calculate page.
export const selectedDate = ref(todayIso())
