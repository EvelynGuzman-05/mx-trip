# MX TRIP — Catálogo Turístico de México

MX TRIP es una aplicación web estática e interactiva para explorar destinos turísticos de México y otros lugares de América Latina. Está construida con Astro y su arquitectura de Islas: la estructura y el contenido se generan como páginas estáticas, y Vue aporta interactividad únicamente en las áreas que la necesitan.

El catálogo ofrece búsqueda, filtros por categoría, paginación y favoritos persistentes. Cada destino cuenta con una ficha estática con información de viaje y una galería interactiva.

## Características

- Catálogo de destinos con paginación.
- Búsqueda en tiempo real por destino, ubicación o categoría y filtrado por categorías.
- Favoritos guardados en `localStorage`, con vista dedicada y sincronización entre componentes.
- Fichas estáticas en `/destino/[slug]/`, generadas a partir de los datos del catálogo.
- Galería interactiva, reseña, ficha técnica de viaje, tips y checklist de actividades sugeridas.
- Datos de ubicación, enlaces de mapas y destinos cercanos asociados a cada destino.
- Navegación entre catálogo y fichas con retorno al inicio de página y restablecimiento de filtros desde Inicio.
- Diseño adaptable con estilos de Tailwind CSS.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| [Astro](https://astro.build/) | Framework y generación estática de páginas; configuración de rutas con trailing slash. |
| [Vue 3](https://vuejs.org/) | Islas interactivas para búsqueda, catálogo, favoritos, paginación y galería. |
| [@astrojs/vue](https://docs.astro.build/en/guides/integrations-guide/vue/) | Integración de componentes Vue en Astro. |
| TypeScript | Tipado de datos, props y lógica de las islas Vue. |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilos utilitarios, integrado mediante `@tailwindcss/vite`. |
| [Font Awesome 6.4](https://fontawesome.com/) | Iconografía cargada desde CDN en el layout. |
| Inter | Tipografía cargada desde Google Fonts. |
| Node.js `>=22.23.4` | Entorno requerido por el proyecto. |
| Cloudflare Pages | Plataforma de despliegue estático indicada para el proyecto; la salida de producción es `dist/`. |

## Estructura del Proyecto

```text
public/
├── favicon.ico
└── favicon.svg

src/
├── assets/
│   ├── astro.svg
│   └── background.svg
├── components/
│   ├── .gitkeep
│   ├── Activities.astro
│   ├── Catalog.vue
│   ├── CategoryBar.vue
│   ├── DestinationCard.vue
│   ├── DetailHeader.astro
│   ├── EmptyState.astro
│   ├── FavoriteButton.vue
│   ├── FavoritesNavButton.vue
│   ├── Footer.astro
│   ├── GalleryViewer.vue
│   ├── Nav.astro
│   ├── PaginationControls.vue
│   ├── Review.astro
│   ├── SearchBox.vue
│   ├── TechSpecs.astro
│   └── Tips.astro
├── data/
│   ├── .gitkeep
│   └── data.ts
├── layouts/
│   └── Layout.astro
├── pages/
│   ├── destino/
│   │   └── [slug].astro
│   └── index.astro
├── sections/
│   ├── .gitkeep
│   ├── DetailOverview.astro
│   └── Hero.astro
├── stores/
│   ├── .gitkeep
│   └── catalogStore.ts
├── styles/
│   └── global.css
└── types/
    ├── .gitkeep
    └── Destination.ts
```

- `src/data/data.ts` contiene los destinos y el tamaño de página del catálogo.
- `src/stores/catalogStore.ts` centraliza el estado compartido de búsqueda, filtros, página y favoritos.
- `src/pages/destino/[slug].astro` genera las páginas estáticas de detalle mediante `getStaticPaths`.
- Los componentes `.astro` ofrecen estructura y contenido; los componentes `.vue` se hidratan como islas cuando necesitan estado en el navegador.

## Requisitos

- Node.js `>=22.23.4`.
- npm, incluido con Node.js.

## Instalación y Ejecución

Clona el repositorio e instala las dependencias:

```sh
git clone https://github.com/EvelynGuzman-05/mx-trip.git
cd mx-trip
npm install
```

Inicia el servidor de desarrollo:

```sh
npm run dev
```

Astro mostrará en la terminal la dirección local para abrir el sitio.

## Scripts Disponibles

Los siguientes scripts están definidos en `package.json`:

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor local de desarrollo de Astro. |
| `npm run build` | Genera el sitio estático de producción en `dist/`. |
| `npm run preview` | Sirve localmente el build de producción para previsualizarlo. |
| `npm run astro -- <comando>` | Ejecuta un comando de la CLI de Astro, por ejemplo `npm run astro -- --help`. |

Para ejecutar `astro check`, usa `npx astro check` después de contar con `@astrojs/check` y TypeScript instalados. Esas dependencias no están declaradas actualmente en `package.json`.

## Flujo de Trabajo Colaborativo

1. Crea una rama de trabajo a partir de `main`, usando el prefijo `feature-` (por ejemplo, `feature-filtros`).
2. Implementa y valida los cambios localmente con `npm run build`.
3. Abre un Pull Request hacia `main` y solicita revisión antes de integrar.
4. Mantén `main` protegida mediante revisión de Pull Requests y validaciones automáticas. El workflow de CI del repositorio ejecuta `npm ci` y `npm run build` en pushes y Pull Requests dirigidos a `main`.
