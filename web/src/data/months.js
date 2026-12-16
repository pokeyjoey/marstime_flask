import { MONTHS } from '../lib/marsdate.js'

// Notes are from the article's table. The seasons follow from its equinoxes
// and solstices, and are for the northern hemisphere of Mars.
const DETAILS = {
  Gemini: { season: 'spring', note: 'Gemini 1 - vernal equinox' },
  Cancer: { season: 'spring', note: '' },
  Leo: { season: 'spring', note: 'Leo 24 - Mars at aphelion' },
  Virgo: { season: 'summer', note: 'Virgo 1 - summer solstice' },
  Libra: { season: 'summer', note: '' },
  Scorpius: { season: 'summer', note: '' },
  Sagittarius: { season: 'autumn', note: 'Sagittarius 1 - autumnal equinox' },
  Capricorn: { season: 'autumn', note: 'Dust storm season begins' },
  Aquarius: { season: 'autumn', note: 'Aquarius 16 - Mars at perihelion' },
  Pisces: { season: 'winter', note: 'Pisces 1 - winter solstice' },
  Aries: { season: 'winter', note: 'Dust storm season ends' },
  Taurus: { season: 'winter', note: "Taurus 56 - Martian New Year's Eve" },
}

export const months = MONTHS.map(({ name, lastSol }, index) => {
  const solsBefore = index === 0 ? 0 : MONTHS[index - 1].lastSol
  return { name, sols: lastSol - solsBefore, firstSol: solsBefore + 1, ...DETAILS[name] }
})

export function seasonOf(monthName) {
  return DETAILS[monthName].season
}
