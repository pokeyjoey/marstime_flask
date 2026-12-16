import { describe, expect, test } from 'vitest'
import { getMarsDate, todayIso } from '../src/lib/marsdate.js'

describe('getMarsDate', () => {
  // Same dates and expected values as app/mars/tests/test_marsdate.py and
  // app/tests/test_api.py. Change them in both places.
  test.each([
    ['first date of calendar', '1961-01-01', '1 Gemini I'],
    ['Mariner 6 flyby', '1969-07-31', '15 Sagittarius V'],
    ['Mariner 7 flyby', '1969-08-05', '20 Sagittarius V'],
    ['Mariner 9 orbit', '1971-11-14', '20 Pisces VI'],
    ['Mars 2 and 3 land', '1971-12-02', '37 Pisces VI'],
    ['Viking 1 arrives in orbit', '1976-06-19', '41 Leo IX'],
    ['Viking 2 landing', '1976-09-03', '49 Virgo IX'],
    ['Viking 1 landing', '1976-07-20', '5 Virgo IX'],
    ['2015 date', '2015-01-27', '48 Pisces XXIX'],
    ['article worked example', '1993-11-23', '47 Scorpius XVIII'],
  ])('%s: %s is %s', (_name, earthDate, expected) => {
    expect(getMarsDate(earthDate).text).toBe(expected)
  })

  test.each([
    ['1964-09-29', '55 Taurus II'],
    ['1964-09-30', '56 Taurus II'],
    ['1964-10-01', '56 Taurus II'], // was '0 Gemini III'
    ['1964-10-02', '1 Gemini III'],
    ['1968-06-30', '55 Taurus IV'],
    ['1968-07-01', '56 Taurus IV'], // was '0 Gemini V'
    ['1968-07-02', '1 Gemini V'],
  ])('new year has no day zero: %s is %s', (earthDate, expected) => {
    expect(getMarsDate(earthDate).text).toBe(expected)
  })

  test.each(['', 'abc', '1993/11/23', '1993-1-5', '2015-02-30', '2015-13-01', '1960-12-31'])(
    'rejects %j',
    (earthDate) => {
      expect(() => getMarsDate(earthDate)).toThrow(RangeError)
    },
  )
})

test('todayIso uses the local calendar date', () => {
  expect(todayIso(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05')
  expect(todayIso(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
})
