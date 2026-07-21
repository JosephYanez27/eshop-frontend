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
