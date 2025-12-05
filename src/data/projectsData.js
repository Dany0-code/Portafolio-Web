export const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Plataforma de comercio electrónico completa con carrito de compras, pasarela de pago y panel de administración.",
    image: "/src/assets/images/projects/project1.png",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "Full Stack",
    demoUrl: "https://demo-proyecto1.com",
    githubUrl: "https://github.com/tu-usuario/proyecto1",
    featured: true
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Aplicación de gestión de tareas con funcionalidad drag & drop, categorías y sistema de prioridades.",
    image: "/src/assets/images/projects/project2.png",
    tags: ["React", "Firebase", "Material-UI"],
    category: "Frontend",
    demoUrl: "https://demo-proyecto2.com",
    githubUrl: "https://github.com/tu-usuario/proyecto2",
    featured: true
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Dashboard del clima con pronóstico de 7 días, gráficos interactivos y geolocalización.",
    image: "/src/assets/images/projects/project3.png",
    tags: ["React", "API Integration", "Chart.js"],
    category: "Frontend",
    demoUrl: "https://demo-proyecto3.com",
    githubUrl: "https://github.com/tu-usuario/proyecto3",
    featured: false
  },
  {
    id: 4,
    title: "REST API Backend",
    description: "API RESTful para gestión de usuarios, autenticación JWT y documentación con Swagger.",
    image: "/src/assets/images/projects/project4.png",
    tags: ["Node.js", "Express", "PostgreSQL", "JWT"],
    category: "Backend",
    demoUrl: null,
    githubUrl: "https://github.com/tu-usuario/proyecto4",
    featured: false
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "Sitio web personal responsive con animaciones suaves y diseño moderno.",
    image: "/src/assets/images/projects/project5.png",
    tags: ["React", "CSS3", "Vite"],
    category: "Frontend",
    demoUrl: "https://tu-portfolio.com",
    githubUrl: "https://github.com/tu-usuario/portfolio",
    featured: true
  },
  {
    id: 6,
    title: "Social Media Dashboard",
    description: "Dashboard para análisis de redes sociales con métricas en tiempo real y gráficos.",
    image: "/src/assets/images/projects/project6.png",
    tags: ["React", "Redux", "D3.js", "API"],
    category: "Full Stack",
    demoUrl: "https://demo-proyecto6.com",
    githubUrl: "https://github.com/tu-usuario/proyecto6",
    featured: false
  }
]

// Categorías disponibles para filtrado
export const projectCategories = [
  "Todos",
  "Frontend",
  "Backend",
  "Full Stack"
]
