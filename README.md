# Directorio Bariátrico CMCOEM (BARIALINKS)

## Descripción del Proyecto

Este proyecto es una plataforma web moderna y completa diseñada para ser el directorio oficial del **Colegio Mexicano de Cirugía de Obesidad y Enfermedades Metabólicas (CMCOEM)**. Su objetivo principal es conectar a pacientes con profesionales de la salud certificados y especializados en el tratamiento de la obesidad en México.

La aplicación permite a los usuarios buscar, encontrar y contactar a cirujanos bariátricos, nutriólogos, psicólogos y otros especialistas. Además, ofrece a los profesionales una plataforma para gestionar su perfil, aumentar su visibilidad y acceder a herramientas exclusivas.

## Tecnologías Utilizadas

La aplicación está construida exclusivamente con un stack de tecnologías de vanguardia para el frontend, asegurando un alto rendimiento, una excelente experiencia de usuario y un desarrollo ágil.

- **Framework:** React 18.2.0
- **Build Tool:** Vite
- **Enrutamiento:** React Router 6.16.0
- **Estilos:** TailwindCSS 3.3.2
- **Componentes UI:** shadcn/ui (construido sobre Radix UI)
- **Animaciones:** Framer Motion 10.16.4
- **Iconos:** Lucide React 0.292.0
- **Backend y Base de Datos:** Supabase (para autenticación y persistencia de datos)
- **Pagos:** Stripe (para la gestión de suscripciones)
- **Mapas:** Google Maps Platform (a través de `@react-google-maps/api`)

## Estructura de Carpetas

El proyecto sigue una estructura organizada y modular para facilitar el mantenimiento y la escalabilidad.

```
/src
├── components/         # Componentes reutilizables de la UI
│   ├── admin/          # Componentes específicos del panel de admin
│   ├── analytics/      # Componentes para visualización de datos
│   ├── badges/         # Insignias y distintivos
│   ├── blog/           # Componentes relacionados con el blog
│   ├── company/        # Componentes para perfiles de empresa
│   ├── contact/        # Componentes del formulario de contacto
│   ├── directory/      # Componentes del directorio (búsqueda, tarjetas, mapa)
│   ├── icons/          # Iconos SVG personalizados
│   ├── layout/         # Componentes de estructura (Navbar, Footer)
│   ├── notices/        # Componentes para el sistema de avisos
│   ├── profile/        # Componentes para la gestión del perfil de profesional
│   ├── register/       # Componentes del formulario de registro multi-paso
│   ├── sponsors/       # Componentes relacionados con patrocinadores
│   ├── subscriptions/  # Componentes para planes y gestión de suscripciones
│   └── ui/             # Componentes base de shadcn/ui (Button, Card, etc.)
│
├── config/             # Archivos de configuración (datos mock, planes, etc.)
│
├── contexts/           # Contextos de React para estado global
│
├── hooks/              # Hooks personalizados (useDebounce, useGeolocation, etc.)
│
├── lib/                # Librerías y utilidades auxiliares
│
├── pages/              # Componentes que representan las páginas de la aplicación
│
├── App.jsx             # Componente raíz y configuración de rutas
├── index.css           # Estilos globales y configuración de Tailwind
└── main.jsx            # Punto de entrada de la aplicación
```

## Instalación y Ejecución

Para levantar el proyecto en un entorno de desarrollo local, sigue estos pasos:

1.  **Clonar el repositorio:**
    ```bash
    git clone <url-del-repositorio>
    cd <nombre-del-repositorio>
    ```

2.  **Instalar dependencias:**
    El entorno se encarga de instalar las dependencias automáticamente al detectar cambios en `package.json`.

3.  **Configurar variables de entorno:**
    Crea un archivo `.env` en la raíz del proyecto y añade las claves necesarias para los servicios de terceros.
    ```
    VITE_SUPABASE_URL=TU_URL_DE_SUPABASE
    VITE_SUPABASE_ANON_KEY=TU_CLAVE_ANONIMA_DE_SUPABASE
    VITE_STRIPE_PUBLISHABLE_KEY=TU_CLAVE_PUBLICABLE_DE_STRIPE
    VITE_GOOGLE_MAPS_API_KEY=TU_API_KEY_DE_GOOGLE_MAPS
    ```

4.  **Ejecutar el servidor de desarrollo:**
    El entorno ejecuta este comando automáticamente.
    ```bash
    npm run dev
    ```
    La aplicación estará disponible en `http://localhost:3000`.

## Lógica General del Proyecto

### Flujo de Datos y Estado

- **Estado Local:** Se utiliza `useState` y `useReducer` para gestionar el estado de componentes individuales.
- **Estado Global:** Se emplea `React Context` para gestionar estados que necesitan ser compartidos a través de la aplicación, como la información de autenticación del usuario (`SupabaseAuthContext`), los datos de la suscripción (`SubscriptionContext`) y la información de la empresa (`CompanyContext`).
- **Persistencia de Datos:** Inicialmente, se utiliza `localStorage` para prototipar y guardar datos de sesión (como la información de la empresa en creación). La solución final y recomendada es **Supabase** para una base deatos robusta y segura.

### Autenticación y Permisos

- La autenticación se maneja a través de **Supabase Auth**. El `SupabaseAuthContext` provee la información del usuario y los métodos para `signIn` y `signOut`.
- Se ha implementado un sistema de permisos basado en roles (`/config/permissions.js`). El hook `usePermissions` permite verificar si un usuario tiene permiso para ver una página o realizar una acción, protegiendo rutas y funcionalidades.

### Búsqueda y Directorio

- El hook `useProfessionalsSearch` centraliza la lógica de búsqueda, filtrado y paginación de profesionales y empresas.
- La página del directorio (`/pages/DirectoryPage.jsx`) combina la barra de búsqueda, filtros avanzados, y la visualización de resultados en formato de lista o mapa interactivo con Google Maps.

### Panel de Administración

- El panel de admin es una sección protegida que permite gestionar las solicitudes de registro, los perfiles de profesionales, las empresas, el contenido del blog y otras configuraciones del sistema.
- Está organizado en pestañas para una navegación clara y eficiente.