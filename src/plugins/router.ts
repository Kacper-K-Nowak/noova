import { createRouter, createWebHistory } from 'vue-router';

export const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_ROUTER_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/Home.vue')
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('@/views/Products.vue')
    },
    {
      path: '/products/:id',
      name: 'product-detail',
      component: () => import('@/views/ProductDetail.vue')
    },
    {
      path: '/solutions',
      name: 'solutions',
      component: () => import('@/views/Solutions.vue')
    },
    {
      path: '/technology',
      name: 'technology',
      component: () => import('@/views/Technology.vue')
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/About.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('@/views/Contact.vue')
    },
    {
      path: '/:catchAll(.*)',
      component: () => import('@/views/PageNotFound.vue')
    }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});
