export interface Project {
  id: number
  slug: string
  title: string
  description: {
    es: string
    en: string
  }
  image: string
  tags: string[]
  link: string
  github: string
  featured?: boolean
  /** Accent color of the project scene on the home page */
  color?: string
}

export const projectsData: Project[] = [
  {
    id: 1,
    slug: "cargasafe",
    title: "CargaSafe",
    description: {
      es: "Aplicación web para la gestión y monitoreo seguro de cargas, que permite rastrear envíos, controlar su estado y garantizar la integridad durante el transporte.",
      en: "Web application for secure cargo management and monitoring, allowing tracking of shipments, control of their status and ensuring integrity during transport."
    },
    image: "/projects/cargasafe.png",
    tags: ["Angular", "Java", "PostgreSQL"],
    link: "https://cargasafe.web.app/login",
    github: "https://github.com/Los-Parkers-IoT/iot-solutions-development-cargasafe-frontend",
    featured: true,
    color: "#ff7a1a"
  },
  {
    id: 2,
    slug: "connectly",
    title: "Connectly",
    description: {
      es: "Plataforma de conectividad que facilita la comunicación y colaboración entre usuarios, con interfaz intuitiva y características avanzadas de networking.",
      en: "Connectivity platform that facilitates communication and collaboration between users, with intuitive interface and advanced networking features."
    },
    image: "/projects/connectly.png",
    tags: ["Python", "Tailwind", "MySQL"],
    link: "https://connectly-ywvg.onrender.com/login",
    github: "https://github.com/Connectly-Red-Social",
    featured: true,
    color: "#22d3ee"
  },
  {
    id: 3,
    slug: "nutrigain",
    title: "NutriGain",
    description: {
      es: "Aplicación de nutrición y fitness que ayuda a los usuarios a rastrear su ingesta calórica, planificar comidas y alcanzar sus objetivos de salud.",
      en: "Nutrition and fitness application that helps users track their caloric intake, plan meals and achieve their health goals."
    },
    image: "/projects/nutrigain.png",
    tags: ["Angular", "Java", "MySQL"],
    link: "https://front-azl2.vercel.app/",
    github: "https://github.com/UPC-NutriGain",
    featured: true,
    color: "#a3e635"
  },
  {
    id: 53,
    slug: "geops",
    title: "GeOps",
    description: {
      es: "GeoPS Labs (Geo Publicity Service) es una plataforma web que conecta comercios de productos asiáticos (Corea, Japón y China) con consumidores de Lima Moderna mediante geolocalización y notificaciones web push, ofreciendo promociones relevantes en tiempo real.",
      en: "GeoPS Labs (Geo Publicity Service) is a web platform that connects Asian product stores (Korea, Japan and China) with consumers in Lima Moderna through geolocation and web push notifications, delivering relevant promotions in real time."
    },
    image: "/projects/geops.png",
    tags: ["Angular", "TypeScript", "Java"],
    link: "https://geops-app-web.vercel.app",
    github: "https://github.com/GeopsEnterprise",
    featured: true,
    color: "#e879f9"
  },
  {
    id: 54,
    slug: "geoentry",
    title: "GeoEntry",
    description: {
      es: "Sistema IoT de hogar inteligente que se activa cuando te acercas: verifica tu proximidad por geolocalización para abrir la cerradura electrónica y controlar iluminación, temperatura y aromatizadores. Incluye app web, app móvil, API REST y una API edge para dispositivos IoT.",
      en: "Smart home IoT system that activates as you approach: it checks your proximity through geolocation to unlock the electronic lock and control lighting, temperature and air fresheners. Includes a web app, mobile app, REST API and an edge API for IoT devices."
    },
    image: "/projects/geoentry.png",
    tags: ["React", "NestJS", "React Native", "Flask", "Supabase"],
    link: "https://geoentry-frontend-flax.vercel.app/login",
    github: "https://github.com/Geoentry-Enterprise"
  },
  {
    id: 4,
    slug: "smart-garden",
    title: "Smart Garden",
    description: {
      es: "Plataforma web para aprender hidroponía: cursos en línea, libros y un foro de comunidad, desde principiantes hasta expertos. Busca promover la autosuficiencia en cultivos urbanos y rurales.",
      en: "Web platform to learn hydroponics: online courses, books and a community forum, from beginners to experts. It aims to promote self-sufficiency in urban and rural growing."
    },
    image: "/projects/smart-garden.png",
    tags: ["Angular", "Java", "MySQL"],
    link: "https://smartgardenn.netlify.app/",
    github: "https://github.com/UPC-SmartGarden-SW56"
  }
]
