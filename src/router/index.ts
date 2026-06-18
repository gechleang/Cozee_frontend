import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('@/pages/HomePage.vue') },
    { path: '/packages', name: 'packages', component: () => import('@/pages/PackagesPage.vue') },
    { path: '/rooms', name: 'rooms', component: () => import('@/pages/RoomsPage.vue') },
    { path: '/services', name: 'services', component: () => import('@/pages/ServicesPage.vue') },
    { path: '/booking', name: 'booking', component: () => import('@/pages/BookingPage.vue') },
    { path: '/contact', name: 'contact', component: () => import('@/pages/ContactPage.vue') },
    { path: '/login', name: 'login', component: () => import('@/pages/LoginPage.vue') },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/pages/CustomerDashboardPage.vue'),
      meta: { layout: 'dashboard' },
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('@/pages/AdminDashboardPage.vue'),
      meta: { layout: 'dashboard' },
    },
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
