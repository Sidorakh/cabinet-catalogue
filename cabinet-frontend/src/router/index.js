/**
 * router/index.ts
 *
 * Automatic routes for `./src/pages/*.vue`
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'

/** @type {import'vue-router').RouteRecordRaw} */
const routes = [
  {
    name: 'HomePage',
    path: '/',
    component: ()=>import('@/pages/HomePage.vue'),
  },
  {
    name: 'SearchPage',
    path: '/search',
    component: ()=>import('@/pages/SearchPage.vue'),
  },
  {
    name: 'CollectionPage',
    path: '/collections/:collection_id',
    component: ()=>import('@/pages/CollectionPage.vue'),
  },
  {
    name: 'ItemPage',
    path: '/items/:item_id',
    component: ()=>import('@/pages/ItemPage.vue'),
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router
