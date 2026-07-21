<script setup>
import { Icon } from '@iconify/vue'
import './styles/AboutView.css'

const services = [
  {
    icon: 'material-symbols-light:layers-outline',
    title: 'BuildingBlocks',
    subtitle: 'Libreria compartida (class library)',
    points: [
      'CQRS: interfaces base ICommand, ICommandHandler, IQuery, IQueryHandler',
      'Behaviors de MediatR: ValidationBehavior (ejecuta FluentValidation antes de cada handler) y LoggingBehavior',
      'Excepciones de dominio (NotFoundException, BadRequestException, InternalServerException) y un CustomExceptionHandler (IExceptionHandler de .NET 8+) que traduce cualquier excepcion a un ProblemDetails con el status code correcto',
    ],
  },
  {
    icon: 'material-symbols-light:inventory-2-outline',
    title: 'Catalog.API',
    subtitle: 'Catalogo de productos — PostgreSQL vía Marten',
    points: [
      'Modelo Product: Id (Guid), Name, Description, Category (lista), ImageFiles, Price',
      'Endpoints con Carter + MediatR: crear, actualizar y eliminar por Id; listar con paginacion; buscar por nombre; filtrar por categoria',
      'Variantes "por nombre" (actualizar/eliminar) con manejo de ambiguedad: 404 si no hay coincidencias, 409 Conflict si hay mas de una',
    ],
  },
  {
    icon: 'material-symbols-light:shopping-cart-outline',
    title: 'Basket.API',
    subtitle: 'Carrito de compras — PostgreSQL + Redis',
    points: [
      'Modelo ShoppingCart (UserName, items, TotalPrice) y ShoppingCartItem (Quantity, Color, Price, ProductId, ProductName): un snapshot del producto, no una referencia viva al catalogo',
      'PostgreSQL vía Marten como fuente de verdad, Redis como cache',
      'Patron Decorator: CachedBasketRepository envuelve a BasketRepository aplicando cache-aside con Redis (paquete Scrutor) — los handlers solo conocen la interfaz IBasketRepository',
    ],
  },
]

const infrastructure = [
  { name: 'catalogdb', tech: 'PostgreSQL 15', port: '5433' },
  { name: 'basketdb', tech: 'PostgreSQL 15', port: '5434' },
  { name: 'distributedcache', tech: 'Redis', port: '6379' },
  { name: 'catalog.api', tech: 'Catalog.API', port: '8080' },
  { name: 'basket.api', tech: 'Basket.API', port: '8081' },
]

const frontendStack = [
  {
    icon: 'material-symbols-light:bolt-outline',
    title: 'Vue 3 + Vite',
    description: 'Composition API con <script setup> y recarga en caliente.',
  },
  {
    icon: 'material-symbols-light:route-outline',
    title: 'Vue Router 4',
    description: 'Rutas anidadas bajo un layout comun, cada vista se carga bajo demanda (lazy loading).',
  },
  {
    icon: 'material-symbols-light:cloud-sync-outline',
    title: 'Axios por microservicio',
    description: 'Una instancia de cliente HTTP por servicio (catalogo y carrito), sin una unica baseURL global.',
  },
  {
    icon: 'material-symbols-light:data-object',
    title: 'Composables',
    description: 'Estado compartido con refs a nivel de modulo (useCart, useUserRole, useCustomerName) en vez de una libreria como Pinia.',
  },
  {
    icon: 'material-symbols-light:swap-horiz',
    title: 'Proxy de Vite',
    description: 'En desarrollo, redirige /api/catalog y /api/basket a los microservicios reales para evitar bloqueos de CORS.',
  },
  {
    icon: 'material-symbols-light:palette-outline',
    title: 'Iconify',
    description: 'Libreria de iconos (@iconify/vue) usada en toda la interfaz.',
  },
]
</script>

<template>
  <section class="about">
    <h1>Acerca de V-Net Shop</h1>
    <p class="intro">
      V-Net Shop es un proyecto academico construido sobre una arquitectura de microservicios en
      .NET (Vertical Slice Architecture + CQRS con MediatR) y un frontend en Vue 3 + Vite que
      consume esos servicios de forma independiente.
    </p>

    <h2>Arquitectura general</h2>
    <p>
      Cada funcionalidad (feature) vive en su propia carpeta junto a su Command/Query, Handler,
      Validator y Endpoint, en vez de separarse en capas horizontales tipo Controllers/Services/
      Repositories. Las operaciones de escritura y lectura se separan con CQRS: ICommand/
      ICommandHandler para escritura, IQuery/IQueryHandler para lectura.
    </p>

    <h2>Microservicios</h2>
    <div class="service-cards">
      <div v-for="service in services" :key="service.title" class="service-card">
        <Icon :icon="service.icon" width="26" />
        <h3>{{ service.title }}</h3>
        <p class="service-subtitle">{{ service.subtitle }}</p>
        <ul>
          <li v-for="point in service.points" :key="point">{{ point }}</li>
        </ul>
      </div>
    </div>

    <div class="highlight">
      <Icon icon="material-symbols-light:hub-outline" width="24" />
      <div>
        <h3>Independencia entre servicios</h3>
        <p>
          Basket y Catalog no comparten base de datos (database per service) ni se llaman entre si
          de forma sincrona. Al agregar un producto al carrito, el frontend copia sus datos
          (nombre, precio) directo del catalogo hacia el item del carrito — una copia congelada,
          no una referencia viva. Esto evita acoplar la disponibilidad de un servicio a la del
          otro, aunque un cambio de precio en el catalogo no se refleje retroactivamente en
          carritos ya armados (comportamiento esperado en e-commerce).
        </p>
      </div>
    </div>

    <h2>Infraestructura (Docker Compose)</h2>
    <div class="infra-table">
      <div class="infra-row infra-row--head">
        <span>Contenedor</span>
        <span>Tecnologia</span>
        <span>Puerto</span>
      </div>
      <div v-for="item in infrastructure" :key="item.name" class="infra-row">
        <span>{{ item.name }}</span>
        <span>{{ item.tech }}</span>
        <span>{{ item.port }}</span>
      </div>
    </div>
    <p class="note">
      <Icon icon="material-symbols-light:health-and-safety-outline" width="18" />
      Health checks (Postgres y Redis) expuestos en /health: en proceso de integracion.
    </p>

    <h2>Frontend</h2>
    <div class="cards">
      <div v-for="item in frontendStack" :key="item.title" class="card">
        <Icon :icon="item.icon" width="24" />
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div>
    </div>
  </section>
</template>
