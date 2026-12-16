import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import HistoryView from '../src/views/HistoryView.vue'

function mountHistory() {
  return mount(HistoryView, { global: { stubs: { RouterLink: RouterLinkStub } } })
}

function findRow(wrapper, occasion) {
  return wrapper.findAll('tbody tr').find((row) => row.get('th').text() === occasion)
}

describe('HistoryView', () => {
  test('clicking a date fills in the converter', async () => {
    const wrapper = mountHistory()

    await findRow(wrapper, 'Viking 2 lands').get('button').trigger('click')

    expect(wrapper.get('input').element.value).toBe('1976-09-03')
    expect(wrapper.get('output').text()).toBe('49 Virgo IX')
  })

  test('shows both dates only where they differ', () => {
    const wrapper = mountHistory()
    const differing = wrapper.findAll('tbody tr').filter((row) => row.text().includes('computed'))

    expect(differing.map((row) => row.findAll('td')[1].text())).toEqual([
      '25 Libra III published24 Libra III computed',
      '16 Sagittarius V published15 Sagittarius V computed',
      '38 Pisces VI published37 Pisces VI computed',
      '16 Libra XVIII published15 Libra XVIII computed',
    ])
    expect(findRow(wrapper, 'Calendar begins').findAll('td')[1].text()).toBe('1 Gemini I')
  })
})
