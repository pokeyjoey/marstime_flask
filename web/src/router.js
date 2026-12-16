import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import CalculateView from './views/CalculateView.vue'
import HistoryView from './views/HistoryView.vue'
import AreogatorView from './views/AreogatorView.vue'
import NotFoundView from './views/NotFoundView.vue'

const SITE_TITLE = 'A Calendar for Mars'

export const routes = [
  { path: '/', name: 'home', component: HomeView },
  {
    path: '/calculate',
    name: 'calculate',
    component: CalculateView,
    meta: { title: 'Calculating a Martian Date' },
  },
  {
    path: '/history',
    name: 'history',
    component: HistoryView,
    meta: { title: 'Great Dates in Martian History' },
  },
  {
    path: '/areogator',
    name: 'areogator',
    component: AreogatorView,
    meta: { title: 'The Mars Areogator' },
  },
  {
    path: '/:path(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: 'Page not found' },
  },
]

// Tests pass in a memory history; the site uses the browser's.
export function createAppRouter(history = createWebHistory()) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      // Changing only the query (picking a date) should not move the page.
      if (to.path === from.path) return false
      return { top: 0 }
    },
  })

  router.afterEach((to) => {
    document.title = to.meta.title ? `${to.meta.title} | ${SITE_TITLE}` : SITE_TITLE
  })

  return router
}
