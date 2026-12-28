/**
 * Case-study content. Everything here comes from the projects' public READMEs / repository lists,
 * so nothing is invented. Add `role` or `results` per project when you want to expand a study.
 */
type L = { es: string; en: string }

export interface Repo {
  name: string
  url: string
  lang?: string
  note?: L
}

export interface CaseStudy {
  academic?: boolean
  /** Personal role and period, taken from the public CV */
  role?: L
  period?: L
  contributions?: { es: string[]; en: string[] }
  highlights: { es: string[]; en: string[] }
  repos: Repo[]
}

export const caseStudies: Record<string, CaseStudy> = {
  cargasafe: {
    role: { es: "Software Engineer / Full-Stack Developer (IoT)", en: "Software Engineer / Full-Stack Developer (IoT)" },
    period: { es: "Agosto – Diciembre 2025", en: "August – December 2025" },
    contributions: {
      es: [
        "Diseñé e implementé una plataforma IoT end-to-end para monitoreo de cadena de frío, integrando sensores de temperatura, humedad, vibración y GPS.",
        "Desarrollé el backend con Spring Boot bajo arquitectura Domain-Driven Design (DDD) para gestión de flotas, vehículos, dispositivos, viajes y alertas.",
        "Construí el frontend web en Angular para dashboards operativos, monitoreo en tiempo real y gestión administrativa.",
        "Desarrollé una aplicación móvil en Flutter para seguimiento de viajes activos y recepción de alertas.",
        "Integré hardware embebido, Edge computing, APIs REST y clientes web/móvil, asegurando trazabilidad y confiabilidad de los datos.",
      ],
      en: [
        "Designed and built an end-to-end IoT platform for cold-chain monitoring, integrating temperature, humidity, vibration and GPS sensors.",
        "Built the backend with Spring Boot using Domain-Driven Design (DDD) for fleets, vehicles, devices, trips and alerts.",
        "Built the Angular web frontend for operational dashboards, real-time monitoring and administration.",
        "Built a Flutter mobile app to follow active trips and receive alerts.",
        "Integrated embedded hardware, edge computing, REST APIs and web/mobile clients, ensuring data traceability and reliability.",
      ],
    },
    highlights: {
      es: [
        "Dashboard en tiempo real con métricas clave (KPI) y gráficos de incidentes.",
        "Gestión de flota: vehículos y dispositivos IoT (alta, edición y baja).",
        "Sistema de alertas con filtros, orden y flujo de resolución.",
        "Reportes mensuales de incidentes con visualización de datos.",
        "Suscripciones con varios planes de precios.",
        "Autenticación: inicio de sesión, registro y recuperación de contraseña.",
        "Arquitectura Domain-Driven Design con contextos Dashboard, Fleet, Alerts y Subscriptions.",
        "Angular 20 con componentes standalone y carga diferida (lazy loading).",
      ],
      en: [
        "Real-time dashboard with KPI metrics and incident charts.",
        "Fleet management: vehicles and IoT devices (create, edit, delete).",
        "Alert system with filtering, sorting and resolution workflow.",
        "Monthly incident reports with data visualization.",
        "Subscriptions with multiple pricing tiers.",
        "Authentication: login, registration and password recovery.",
        "Domain-Driven Design architecture with Dashboard, Fleet, Alerts and Subscriptions contexts.",
        "Angular 20 with standalone components and lazy loading.",
      ],
    },
    repos: [
      {
        name: "Los-Parkers-IoT",
        url: "https://github.com/Los-Parkers-IoT",
        note: { es: "Organización: backend, frontend, mobile y edge", en: "Organization: backend, frontend, mobile and edge" },
      },
      {
        name: "iot-solutions-development-cargasafe-frontend",
        url: "https://github.com/Los-Parkers-IoT/iot-solutions-development-cargasafe-frontend",
        lang: "TypeScript",
        note: { es: "Frontend Angular", en: "Angular frontend" },
      },
    ],
  },
  connectly: {
    role: { es: "Frontend Engineer (Python) & Algoritmos", en: "Frontend Engineer (Python) & Algorithms" },
    period: { es: "Agosto – Diciembre 2024", en: "August – December 2024" },
    contributions: {
      es: [
        "Implementé detección de comunidades con el algoritmo de Kosaraju sobre un grafo de relaciones e intereses.",
        "Diseñé endpoints REST para relaciones y feed; estado global y composición de componentes en la UI.",
        "Mejoré la afinidad del feed en pruebas A/B internas (más interacciones positivas).",
      ],
      en: [
        "Implemented community detection with Kosaraju's algorithm over a graph of relationships and interests.",
        "Designed REST endpoints for relationships and the feed; global state and component composition in the UI.",
        "Improved feed affinity in internal A/B tests (more positive interactions).",
      ],
    },
    highlights: {
      es: ["Interfaz intuitiva pensada para la comunicación entre usuarios.", "Funciones avanzadas de networking."],
      en: ["Intuitive interface built for user-to-user communication.", "Advanced networking features."],
    },
    repos: [{ name: "Connectly", url: "https://github.com/Connectly-Red-Social/Connectly", lang: "HTML" }],
  },
  nutrigain: {
    academic: true,
    role: { es: "Líder de componentes / Analista (proyectos colaborativos académicos)", en: "Component Lead / Analyst (collaborative academic projects)" },
    period: { es: "Marzo – Julio 2025", en: "March – July 2025" },
    contributions: {
      es: [
        "Definí componentes UI/UX, pipeline de datos y criterios de aceptación; aseguré consistencia técnica y documental.",
      ],
      en: [
        "Defined UI/UX components, the data pipeline and acceptance criteria; kept technical and documentation consistency.",
      ],
    },
    highlights: {
      es: [
        "Seguimiento de la ingesta calórica.",
        "Planificación de comidas.",
        "Seguimiento de objetivos de salud.",
        "Documentación del proyecto final (UPC 2025-01) en un repositorio propio.",
      ],
      en: [
        "Calorie intake tracking.",
        "Meal planning.",
        "Health goal tracking.",
        "Final-project documentation (UPC 2025-01) kept in its own repository.",
      ],
    },
    repos: [
      { name: "NutriGain-Frontend", url: "https://github.com/UPC-NutriGain/NutriGain-Frontend", note: { es: "Aplicación Angular", en: "Angular app" } },
      { name: "NutriGain-Backend", url: "https://github.com/UPC-NutriGain/NutriGain-Backend", lang: "Java" },
      { name: "Landing-Page-NutriGain", url: "https://github.com/UPC-NutriGain/Landing-Page-NutriGain", lang: "HTML" },
      {
        name: "Fake-Api",
        url: "https://github.com/UPC-NutriGain/Fake-Api",
        lang: "JavaScript",
        note: { es: "API simulada para desarrollo", en: "Mock API for development" },
      },
      { name: "Informe", url: "https://github.com/UPC-NutriGain/Informe", note: { es: "Informe del proyecto final", en: "Final project report" } },
    ],
  },
  geops: {
    highlights: {
      es: [
        "Conecta comercios de productos asiáticos (Corea, Japón y China) con consumidores de Lima Moderna.",
        "Geolocalización para mostrar promociones cercanas.",
        "Notificaciones web push con ofertas relevantes en tiempo real.",
      ],
      en: [
        "Connects Asian product stores (Korea, Japan and China) with consumers in Lima Moderna.",
        "Geolocation to surface nearby promotions.",
        "Web push notifications with relevant offers in real time.",
      ],
    },
    repos: [
      { name: "geops-app-web", url: "https://github.com/GeopsEnterprise/geops-app-web", lang: "TypeScript", note: { es: "Aplicación web", en: "Web app" } },
      { name: "geops-backend-api", url: "https://github.com/GeopsEnterprise/geops-backend-api", lang: "Java", note: { es: "API del backend", en: "Backend API" } },
      { name: "geops-landing", url: "https://github.com/GeopsEnterprise/geops-landing", lang: "CSS", note: { es: "Landing page", en: "Landing page" } },
    ],
  },
  geoentry: {
    highlights: {
      es: [
        "La app móvil detecta cuándo llegas o sales de tus zonas usando ubicación en segundo plano.",
        "La API REST (NestJS + Supabase) registra los eventos de proximidad y usa IA para decidir qué sensores del hogar encender.",
        "Los dispositivos ESP32 hablan con una API edge en Flask, autenticados con una clave por dispositivo.",
        "El firmware verifica TLS y protege el punto de acceso de configuración con contraseña.",
      ],
      en: [
        "The mobile app detects when you arrive at or leave your zones using background location.",
        "The REST API (NestJS + Supabase) records proximity events and uses AI to decide which home sensors to switch on.",
        "ESP32 devices talk to a Flask edge API, authenticated with a per-device key.",
        "The firmware verifies TLS and protects its configuration access point with a password.",
      ],
    },
    repos: [
      { name: "geoentry-frontend", url: "https://github.com/Geoentry-Enterprise/geoentry-frontend", lang: "TypeScript", note: { es: "App web", en: "Web app" } },
      {
        name: "geoentry-mobile",
        url: "https://github.com/Geoentry-Enterprise/geoentry-mobile",
        lang: "TypeScript",
        note: { es: "App móvil (Expo / React Native)", en: "Mobile app (Expo / React Native)" },
      },
      { name: "geoentry-rest", url: "https://github.com/Geoentry-Enterprise/geoentry-rest", lang: "TypeScript", note: { es: "API principal (NestJS)", en: "Main API (NestJS)" } },
      {
        name: "geoentry-edge",
        url: "https://github.com/Geoentry-Enterprise/geoentry-edge",
        lang: "Python",
        note: { es: "API edge para dispositivos IoT (Flask)", en: "Edge API for IoT devices (Flask)" },
      },
      { name: "geoentry-iot", url: "https://github.com/Geoentry-Enterprise/geoentry-iot", lang: "C++", note: { es: "Firmware del ESP32", en: "ESP32 firmware" } },
      { name: "geoentry-landing", url: "https://github.com/Geoentry-Enterprise/geoentry-landing", lang: "TypeScript", note: { es: "Landing page", en: "Landing page" } },
      { name: "GeoEntry-Documentation", url: "https://github.com/Geoentry-Enterprise/GeoEntry-Documentation", note: { es: "Documentación", en: "Documentation" } },
    ],
  },
  "smart-garden": {
    role: { es: "Desarrollador Full Stack (proyecto personal)", en: "Full-Stack Developer (personal project)" },
    period: { es: "Agosto – Diciembre 2024", en: "August – December 2024" },
    contributions: {
      es: [
        "Diseñé diagramas C4 (contexto, contenedores, componentes) y el modelo de datos; autenticación y rutas protegidas.",
        "Construí una SPA educativa (cursos, foros, biblioteca) con componentes reutilizables y lazy loading.",
        "Logré un prototipo navegable base para monetización por suscripción, validado en pruebas internas.",
      ],
      en: [
        "Designed C4 diagrams (context, containers, components) and the data model; authentication and protected routes.",
        "Built an educational SPA (courses, forums, library) with reusable components and lazy loading.",
        "Delivered a navigable base prototype for subscription monetization, validated in internal tests.",
      ],
    },
    highlights: {
      es: [
        "Nace para brindar conocimientos a personas interesadas en la hidroponía.",
        "Experiencia de aprendizaje integral: cursos en línea, libros y un foro para la comunidad.",
        "Pensada para todos los niveles, desde principiantes hasta expertos.",
        "Promueve la autosuficiencia en cultivos urbanos y rurales.",
      ],
      en: [
        "Built to share knowledge with people interested in hydroponics.",
        "A complete learning experience: online courses, books and a community forum.",
        "Designed for every level, from beginners to experts.",
        "Promotes self-sufficiency in urban and rural growing.",
      ],
    },
    repos: [
      { name: "smart-garden-frontend", url: "https://github.com/UPC-SmartGarden-SW56/smart-garden-frontend", lang: "TypeScript", note: { es: "Frontend", en: "Frontend" } },
      { name: "smartGarden-backend", url: "https://github.com/UPC-SmartGarden-SW56/smartGarden-backend", lang: "Java", note: { es: "Backend", en: "Backend" } },
      { name: "Landing-Page.github.io", url: "https://github.com/UPC-SmartGarden-SW56/Landing-Page.github.io", lang: "HTML", note: { es: "Landing page", en: "Landing page" } },
      {
        name: "smart-garden-api-fake",
        url: "https://github.com/UPC-SmartGarden-SW56/smart-garden-api-fake",
        note: { es: "API simulada para desarrollo", en: "Mock API for development" },
      },
    ],
  },
}
