export const authRoutes = [
  {
    path: '/',
    name: 'login',
    component: () => import('@/views/auth/LoginPage.vue'),
    meta: {
      layout: 'auth',
      requiresAuth: false,
    },
  },
]

export const appRoutes = [
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/UserDashboard.vue'),
    meta: {
      layout: 'app',
      requiresAuth: true,
    },
  },
  {
    path: '/units',
    name: 'units',
    component: () => import('@/views/UnitsPage.vue'),
    meta: {
      layout: 'app',
      requiresAuth: true,
    },
  },
  {
    path: '/ingredients',
    name: 'ingredients',
    component: () => import('@/views/IngredientsPage.vue'),
    meta: {
      layout: 'app',
      requiresAuth: true,
    },
  },
  {
    path: '/manage-menu',
    name: 'manage-menu',
    component: () => import('@/views/ManageMenu.vue'),
    meta: {
      layout: 'app',
      requiresAuth: true,
    },
  },
  {
    path: '/sale',
    name: 'sale',
    component: () => import('@/views/SalePoint.vue'),
    meta: {
      layout: 'app',
      requiresAuth: true,
    },
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/',
  },
]
