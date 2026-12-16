import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router.js'

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2015, 0, 27, 12) })
})

afterEach(() => {
  vi.useRealTimers()
})

async function open(path) {
  const router = createAppRouter(createMemoryHistory())
  router.push(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [router] } })
  await flushPromises()
  return wrapper
}

test.each([
  ['/', 'A Calendar for Mars'],
  ['/calculate', 'Calculating a Martian Date'],
  ['/history', 'Great Dates in Martian History'],
  ['/areogator', 'The Mars Areogator'],
  ['/no-such-page', 'Page not found'],
])('%s opens its page', async (path, heading) => {
  const wrapper = await open(path)
  expect(wrapper.get('h1').text()).toBe(heading)
})

test("Home shows today's Mars date", async () => {
  const wrapper = await open('/')
  expect(wrapper.get('.date').text()).toBe('48 Pisces XXIX')
})
