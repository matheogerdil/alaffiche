import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Cinema from '@/views/Cinema.vue'
import FilmDescription from '@/components/FilmDescription.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
      {
      path: '/cinema/:id',
      name: 'cinema',
      component: Cinema,
      props: route => ({ listingId: Number(route.params.id) })
    },
          {
      path: '/film/:id',
      name: 'film detail',
      component: FilmDescription,
      props: route => ({ listingId: Number(route.params.id) })
    }
  ]
})

export default router