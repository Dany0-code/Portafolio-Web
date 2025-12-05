# 🎓 Mi Portafolio Web - Estudiante de Ingeniería de Sistemas

Portafolio web personal desarrollado con React como parte de mi proceso de aprendizaje en desarrollo web. Aquí muestro mis proyectos de práctica y las habilidades que voy adquiriendo.

## 📋 Descripción

Este es mi primer portafolio personal construido como parte de una práctica de desarrollo con metodología Scrum. Como estudiante de Ingeniería de Sistemas, este proyecto representa un hito importante en mi formación académica y mi viaje de aprendizaje. El sitio presenta un diseño responsive donde comparto mis proyectos de práctica y mi progreso.

## ✨ Características Principales

- ⚛️ **Mi Primer Proyecto con React** - Aprendiendo arquitectura de componentes
- 📱 **Diseño Responsive** - Practiqué diseño para diferentes dispositivos
- 🎨 **UI/UX Básica** - Interfaz limpia y sencilla
- 📧 **Formulario de Contacto** - Implementación de formulario funcional
- 🔗 **Enlaces a Mis Prácticas** - Links a mis repositorios en GitHub
- ⚡ **Desarrollado con Vite** - Mi primera experiencia con esta herramienta
- 🎯 **Navegación Suave** - Implementé smooth scroll entre secciones

## 🛠️ Tecnologías que Estoy Aprendiendo

### Frontend (En Aprendizaje)
- **React** ^18.2.0 - Mi primera librería de JavaScript
- **Vite** ^4.4.0 - Build tool moderno
- **HTML5 & CSS3** - Fundamentos del desarrollo web
- **JavaScript ES6** - Aprendiendo JavaScript moderno

### Herramientas
- **Git & GitHub** - Control de versiones (nivel básico)
- **VS Code** - Mi editor favorito
- **Chrome DevTools** - Para depurar mi código

### Styling
- **CSS3** - Estilos personalizados
- **Flexbox & Grid** - Aprendiendo layouts modernos
- **Responsive Design** - Diseño adaptable

## 📁 Estructura del Proyecto

```
my-portfolio/
├── public/               # Archivos estáticos
├── src/
│   ├── assets/          # Imágenes y recursos
│   ├── components/      # Componentes React
│   │   ├── layout/     # Header, Footer, Layout
│   │   ├── sections/   # Hero, About, Projects, Skills, Contact
│   │   └── ui/         # Componentes reutilizables
│   ├── data/           # Datos de proyectos y habilidades
│   ├── styles/         # Archivos CSS
│   ├── utils/          # Funciones auxiliares
│   ├── App.jsx         # Componente principal
│   └── main.jsx        # Punto de entrada
├── docs/               # Documentación del proyecto
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Instalación

### Prerrequisitos
- Node.js (v18 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/USERNAME/my-portfolio.git
cd my-portfolio
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno (opcional)**

Si vas a usar el formulario de contacto con EmailJS, crea un archivo `.env` en la raíz:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

4. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

## 💻 Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Crear build de producción
npm run build

# Previsualizar build de producción
npm run preview

# Lint de código
npm run lint
```

## 📦 Build y Deployment

### Crear build de producción
```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

### Deployment

Este proyecto puede ser desplegado en:
- **Vercel** (recomendado para React)
- **Netlify**
- **GitHub Pages**
- **Render**

#### Deployment en Vercel

1. Conecta tu repositorio de GitHub a Vercel
2. Configura el proyecto:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Despliega

## 🎨 Personalización

### Modificar información personal

1. **Datos de proyectos**: Edita `src/data/projectsData.js`
2. **Habilidades**: Edita `src/data/skillsData.js`
3. **Información personal**: Edita `src/data/personalInfo.js`

### Cambiar colores y estilos

Modifica las variables CSS en `src/styles/variables.css`:

```css
:root {
  --primary-color: #your-color;
  --secondary-color: #your-color;
  --text-color: #your-color;
  /* ... más variables */
}
```

### Reemplazar imágenes

Coloca tus imágenes en:
- Avatar: `src/assets/images/avatar.jpg`
- Proyectos: `src/assets/images/projects/`

## 📞 Contacto

- **Email**: tu.email@example.com
- **LinkedIn**: [linkedin.com/in/tu-perfil](https://linkedin.com/in/tu-perfil)
- **GitHub**: [github.com/tu-usuario](https://github.com/tu-usuario)
- **Portfolio**: [tu-portfolio.com](https://tu-portfolio.com)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Siéntete libre de usar este código para tu propio portafolio.

## 🙏 Agradecimientos

- Práctica desarrollada siguiendo metodología Scrum
- Inspiración de diseño de diversos portafolios de desarrolladores
- Comunidad de React y recursos de aprendizaje

## 📊 Metodología de Desarrollo

Este proyecto fue desarrollado siguiendo:
- **Metodología Scrum** con sprint de 14 días
- **Git Flow** con branches feature y pull requests
- **Conventional Commits** para mensajes de commit
- **Definition of Done** para control de calidad

Para más detalles sobre la planificación y desarrollo, consulta la carpeta `docs/`.

---

⭐ **¡Si te gusta este proyecto, dale una estrella en GitHub!** ⭐

Desarrollado con ❤️ por [Tu Nombre]
