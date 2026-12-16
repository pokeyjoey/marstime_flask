import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, test } from 'vitest'
import DateConverter from '../src/components/DateConverter.vue'
import { selectedDate } from '../src/lib/selectedDate.js'

beforeEach(() => {
  selectedDate.value = '2015-01-27'
})

describe('DateConverter', () => {
  test('updates as the date changes', async () => {
    const wrapper = mount(DateConverter)
    expect(wrapper.get('output').text()).toBe('48 Pisces XXIX')

    await wrapper.get('input').setValue('1993-11-23')
    expect(wrapper.get('output').text()).toBe('47 Scorpius XVIII')
  })

  test('explains dates it cannot convert', async () => {
    const wrapper = mount(DateConverter)

    await wrapper.get('input').setValue('1960-12-31')
    expect(wrapper.get('output').text()).toBe('The Mars calendar starts on 1 January 1961.')

    await wrapper.get('input').setValue('')
    expect(wrapper.get('output').text()).toBe('Pick a date to convert it.')
  })
})
