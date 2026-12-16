// JavaScript port of app/mars/marsdate.py: converts Earth dates to
// Dr. Robert Zubrin's Mars calendar. Keep the two versions in step.
//
// Earth dates are 'YYYY-MM-DD' strings, so time zones can't shift the day.

export const SOLS_IN_YEAR = 669
export const FIRST_DATE = '1961-01-01' // 1 Gemini I
export const LAST_DATE = '9999-12-31'

// lastSol is the sol of the Mars year on which the month ends.
export const MONTHS = [
  { name: 'Gemini', lastSol: 61 },
  { name: 'Cancer', lastSol: 126 },
  { name: 'Leo', lastSol: 192 },
  { name: 'Virgo', lastSol: 257 },
  { name: 'Libra', lastSol: 317 },
  { name: 'Scorpius', lastSol: 371 },
  { name: 'Sagittarius', lastSol: 421 },
  { name: 'Capricorn', lastSol: 468 },
  { name: 'Aquarius', lastSol: 514 },
  { name: 'Pisces', lastSol: 562 },
  { name: 'Aries', lastSol: 613 },
  { name: 'Taurus', lastSol: 669 },
]

const MS_PER_DAY = 24 * 60 * 60 * 1000

/** Convert 'YYYY-MM-DD' to a Mars date. Throws RangeError if it can't. */
export function getMarsDate(isoDate) {
  const { year, dayOfYear, daysInYear } = parseEarthDate(isoDate)
  if (isoDate < FIRST_DATE) {
    throw new RangeError('The Mars calendar starts on 1 January 1961.')
  }

  const earthDate = year + dayOfYear / daysInYear
  const marsDate = (8 / 15) * (earthDate - 1961) + 1
  let marsYear = Math.floor(marsDate)
  let solOfYear = roundHalfToEven(SOLS_IN_YEAR * (marsDate - marsYear))

  // Less than half a sol into a new year rounds down to sol 0, which does
  // not exist. The nearest whole sol is the last one of the previous year,
  // 56 Taurus.
  if (solOfYear === 0) {
    marsYear -= 1
    solOfYear = SOLS_IN_YEAR
  }

  const monthIndex = MONTHS.findIndex((month) => solOfYear <= month.lastSol)
  const solsBeforeMonth = monthIndex === 0 ? 0 : MONTHS[monthIndex - 1].lastSol
  const day = solOfYear - solsBeforeMonth
  const month = MONTHS[monthIndex].name
  const romanYear = toRoman(marsYear)

  return { day, month, year: marsYear, romanYear, solOfYear, text: `${day} ${month} ${romanYear}` }
}

/** The visitor's own calendar date as 'YYYY-MM-DD'. */
export function todayIso(now = new Date()) {
  const year = String(now.getFullYear()).padStart(4, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** '1965-07-15' -> '15 July 1965' */
export function formatEarthDate(isoDate) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`))
}

function parseEarthDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  const date = match && new Date(`${isoDate}T00:00:00Z`)
  // Date can roll 30 February over into March, so check it round-trips.
  if (!date || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== isoDate) {
    throw new RangeError('Enter a real date as YYYY-MM-DD.')
  }

  const year = Number(match[1])
  const startOfYear = new Date(`${match[1]}-01-01T00:00:00Z`)
  const dayOfYear = (date - startOfYear) / MS_PER_DAY + 1
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0

  return { year, dayOfYear, daysInYear: isLeapYear ? 366 : 365 }
}

// Python's round() sends exact halves to the even number; Math.round() sends
// them up. Match Python so both versions always agree.
function roundHalfToEven(value) {
  const floor = Math.floor(value)
  const fraction = value - floor
  if (fraction !== 0.5) return Math.round(value)
  return floor % 2 === 0 ? floor : floor + 1
}

const ROMAN_NUMERALS = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
  [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
]

function toRoman(number) {
  let remaining = number
  let result = ''
  for (const [value, numeral] of ROMAN_NUMERALS) {
    while (remaining >= value) {
      result += numeral
      remaining -= value
    }
  }
  return result
}
