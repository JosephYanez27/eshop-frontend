import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../layouts/DefaultLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../views/HomeView.vue'),
        meta: { title: 'Inicio', icon: 'material-symbols-light:home-outline' },
      },
      {
        path: 'catalogo',
        name: 'catalog',
        component: () => import('../views/CatalogView.vue'),
        meta: { title: 'Catalogo', icon: 'material-symbols-light:computer-outline' },
      },
      {
        path: 'contacto',
        name: 'contact',
        component: () => import('../views/ContactView.vue'),
        meta: { title: 'Contacto', icon: 'material-symbols-light:phone-in-talk' },
      },
      {
        path: 'acerca-de',
        name: 'about',
        component: () => import('../views/AboutView.vue'),
        meta: { title: 'Acerca de', icon: 'material-symbols-light:info' },
      },
      // Agrega aqui nuevas vistas como hijas del layout, ej:
      // {
      //   path: 'productos',
      //   name: 'products',
      //   component: () => import('../views/ProductsView.vue'),
      //   meta: { title: 'Productos', icon: 'mdi:package-variant-closed' },
      // },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
