import { createRouter, createWebHistory } from 'vue-router'
import { useAppStore } from '@/store'
import { authRoutes, appRoutes } from './routes'

const routes = [...authRoutes, ...appRoutes]

const router = createRouter({
  history: createWebHistory(),
  linkExactActiveClass: 'active',
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { left: 0, top: 0 }
    }
  },
})

router.beforeEach((to, from, next) => {
  const store = useAppStore()

  if (to.meta.layout === 'auth') {
    store.setMainLayout('auth')
  } else {
    store.setMainLayout('app')
  }

  // Authentication check
  if (to.meta.requiresAuth && !store.isAuthenticated) {
    return next({ name: 'login' })
  }

  next()
})

export default router
