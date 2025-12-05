# PARTE 2: IMPLEMENTACIÓN Y REPOSITORIO GIT

## 2.1 Configuración Inicial del Proyecto

### Comandos ejecutados para crear el proyecto React

```powershell
# Navegar a la carpeta del workspace
cd d:\my-portfolio

# Crear proyecto React con Vite (más rápido que Create React App)
npm create vite@latest . -- --template react

# Instalar dependencias base
npm install

# Instalar dependencias adicionales necesarias
npm install react-icons          # Iconos para redes sociales y UI
npm install emailjs-com          # Servicio para formulario de contacto
npm install react-scroll         # Scroll suave entre secciones

# Instalar dependencias de desarrollo (opcional)
npm install -D sass              # Preprocesador CSS (opcional)
```

### Configuración del entorno de desarrollo

**Editor:** Visual Studio Code  
**Node Version:** v18+ o v20+  
**Package Manager:** npm

### Scripts disponibles en package.json

```json
{
  "scripts": {
    "dev": "vite",              // Iniciar servidor de desarrollo
    "build": "vite build",       // Crear build de producción
    "preview": "vite preview"    // Previsualizar build de producción
  }
}
```

### Comando para iniciar el proyecto

```powershell
npm run dev
```

---

## 2.2 Configuración de Git

### Inicializar repositorio local

```powershell
# Inicializar Git en el proyecto
git init

# Configurar nombre de usuario (si no está configurado globalmente)
git config user.name "Tu Nombre"
git config user.email "tu.email@example.com"

# Verificar configuración
git config --list
```

### Crear repositorio en GitHub

**Pasos manuales:**
1. Ir a https://github.com
2. Click en "New repository"
3. Nombre del repositorio: `my-portfolio`
4. Descripción: "Personal portfolio website built with React"
5. Público o Privado (según preferencia)
6. NO inicializar con README, .gitignore o licencia (ya los tendremos localmente)
7. Click en "Create repository"

### Conectar repositorio local con remoto

```powershell
# Agregar repositorio remoto (reemplazar USERNAME con tu usuario de GitHub)
git remote add origin https://github.com/USERNAME/my-portfolio.git

# Verificar que se agregó correctamente
git remote -v

# Cambiar rama principal a 'main' (si es necesario)
git branch -M main
```

### Primer commit

```powershell
# Agregar todos los archivos al staging area
git add .

# Crear el primer commit
git commit -m "feat: initial project setup with Vite and React"

# Subir a GitHub
git push -u origin main
```

### URL del Repositorio en GitHub
```
https://github.com/USERNAME/my-portfolio
```
*Reemplazar USERNAME con tu usuario real de GitHub*

---

## 2.3 Estrategia de Branching

### Estructura de Ramas

```
main (producción)
  └── develop (integración)
       ├── feature/header-navigation
       ├── feature/hero-section
       ├── feature/about-section
       ├── feature/projects-section
       ├── feature/skills-section
       ├── feature/contact-section
       ├── feature/footer
       └── feature/responsive-design
```

### Ramas Principales

#### 1. `main` (Rama de Producción)
- **Propósito:** Código listo para producción
- **Protegida:** Solo se hace merge desde develop
- **Deploy:** Automático a Netlify/Vercel (opcional)
- **Reglas:** 
  - No se hace commit directo
  - Solo merge después de testing completo

#### 2. `develop` (Rama de Integración)
- **Propósito:** Integración de features completadas
- **Base:** Para crear todas las ramas feature
- **Testing:** Se prueba antes de merge a main

### Convención de Nombres para Ramas Feature

**Formato:**
```
feature/<descripcion-corta-kebab-case>
```

**Ejemplos:**
- `feature/header-navigation`
- `feature/hero-section`
- `feature/about-section`
- `feature/projects-section`
- `feature/skills-section`
- `feature/contact-form`
- `feature/footer-component`
- `feature/responsive-design`
- `feature/scroll-animations`

**Otras convenciones:**
```
fix/<descripcion>        # Para corrección de bugs
style/<descripcion>      # Para cambios de estilos
refactor/<descripcion>   # Para refactorización de código
docs/<descripcion>       # Para documentación
```

### Diagrama de Branching

```
main ──────────────●────────────●────────────●─────> (Production)
                    \            \            \
develop ─────●─────●●─────●─────●●─────●─────●●───> (Integration)
              \   /  \   /  \   /  \   /  \   /
feature/A ────●─●    │   │   │   │   │   │   │
feature/B ───────────●─●  │   │   │   │   │   │
feature/C ────────────────●─●  │   │   │   │   │
feature/D ─────────────────────●─●  │   │   │   │

Legend:
● = Commit
●● = Merge
```

---

## 2.4 Flujo de Trabajo Git

### Proceso Completo para Cada Historia de Usuario

#### Paso 1: Crear Rama Feature

```powershell
# Asegurarse de estar en develop actualizado
git checkout develop
git pull origin develop

# Crear y cambiar a nueva rama feature
git checkout -b feature/hero-section
```

#### Paso 2: Desarrollar la Funcionalidad

```powershell
# Trabajar en los archivos necesarios
# Hacer cambios en el código

# Ver estado de cambios
git status

# Ver diferencias específicas
git diff
```

#### Paso 3: Realizar Commits Atómicos

```powershell
# Agregar archivos específicos (preferido sobre git add .)
git add src/components/Hero.jsx
git add src/styles/Hero.css

# O agregar todos los cambios
git add .

# Commit con mensaje descriptivo
git commit -m "feat(hero): add hero section with CTA button"

# Continuar desarrollando y haciendo commits regulares
git add .
git commit -m "style(hero): add responsive styles for mobile"

git add .
git commit -m "feat(hero): implement smooth scroll to contact"
```

#### Paso 4: Mantener Rama Actualizada

```powershell
# Sincronizar con develop periódicamente
git checkout develop
git pull origin develop
git checkout feature/hero-section
git merge develop

# O usar rebase (más limpio)
git rebase develop
```

#### Paso 5: Subir Rama a GitHub

```powershell
# Primera vez
git push -u origin feature/hero-section

# Siguientes veces
git push
```

#### Paso 6: Crear Pull Request

**En GitHub (interfaz web):**
1. Ir al repositorio en GitHub
2. Verás banner "Compare & pull request" - hacer click
3. **Base:** `develop` ← **Compare:** `feature/hero-section`
4. Título: "Feature: Implement Hero Section"
5. Descripción:
```markdown
## Descripción
Implementación de la sección Hero con presentación personal y CTA

## Cambios realizados
- ✅ Componente Hero con nombre y rol profesional
- ✅ Avatar/imagen de perfil
- ✅ Botón CTA para contacto
- ✅ Estilos responsive
- ✅ Smooth scroll a sección de contacto

## Checklist
- [x] Funcionalidad probada
- [x] Responsive en móvil, tablet, desktop
- [x] Sin errores en consola
- [x] Código sigue convenciones
- [x] Comentarios agregados donde es necesario

## Screenshots
[Adjuntar capturas de pantalla]

## Historia de Usuario
Relacionada con Historia #2: Sección Hero/Presentación
Puntos: 5
```
6. Asignar a ti mismo
7. Agregar labels: `feature`, `high-priority`
8. Click en "Create pull request"

#### Paso 7: Review del Pull Request

**Self-Review (en este caso):**
1. Revisar todos los cambios en la pestaña "Files changed"
2. Verificar que no hay código comentado innecesario
3. Verificar que no hay console.logs de debug
4. Verificar que los commits son claros
5. Agregar comentarios si algo necesita documentación

#### Paso 8: Merge a Develop

```powershell
# Opción A: Merge desde GitHub (recomendado)
# Click en "Merge pull request" en GitHub
# Click en "Confirm merge"
# Click en "Delete branch" para limpiar

# Opción B: Merge desde terminal
git checkout develop
git merge feature/hero-section
git push origin develop

# Eliminar rama feature local
git branch -d feature/hero-section

# Eliminar rama feature remota
git push origin --delete feature/hero-section
```

#### Paso 9: Actualizar Local

```powershell
# Actualizar develop local
git checkout develop
git pull origin develop

# Listo para crear siguiente feature branch
```

---

## 2.5 Convenciones de Commits

### Formato de Mensajes de Commit

Seguimos **Conventional Commits**:

```
<type>(<scope>): <subject>

<body> (opcional)

<footer> (opcional)
```

### Types (Tipos)

- **feat:** Nueva funcionalidad
- **fix:** Corrección de bug
- **style:** Cambios de formato, estilos CSS
- **refactor:** Refactorización de código
- **docs:** Cambios en documentación
- **test:** Agregar o modificar tests
- **chore:** Tareas de mantenimiento, dependencias

### Ejemplos de Commits

#### 1. Nueva funcionalidad - Header
```bash
git commit -m "feat(header): implement sticky navigation with smooth scroll"
```

#### 2. Corrección de bug - Responsive
```bash
git commit -m "fix(projects): correct grid layout in mobile viewport"
```

#### 3. Estilos - Hero section
```bash
git commit -m "style(hero): update color palette and typography"
```

#### 4. Refactorización - Componentes
```bash
git commit -m "refactor(components): extract ProjectCard to separate component"
```

#### 5. Documentación
```bash
git commit -m "docs(readme): add installation and usage instructions"
```

#### 6. Commit con body
```bash
git commit -m "feat(contact): add email form with validation

- Implement form fields: name, email, message
- Add client-side validation for required fields
- Integrate EmailJS for form submission
- Display success/error messages"
```

#### 7. Commit de feature completa
```bash
git commit -m "feat(skills): implement skills section with technology icons

Display technical skills organized by categories:
- Frontend: React, JavaScript, HTML, CSS
- Backend: Node.js, Express
- Tools: Git, VS Code, Figma

Includes hover effects and responsive grid layout"
```

#### 8. Fix con referencia
```bash
git commit -m "fix(footer): correct social media links alignment

Fixes alignment issue on mobile devices where icons
were stacking vertically instead of horizontal layout"
```

#### 9. Cambio de dependencias
```bash
git commit -m "chore(deps): install EmailJS and React Icons packages"
```

#### 10. Mejora de performance
```bash
git commit -m "perf(images): optimize project images and implement lazy loading"
```

### Reglas para Buenos Commits

✅ **DO:**
- Usar imperativo en el subject ("add" no "added")
- Mantener el subject bajo 50 caracteres
- Capitalizar el subject
- No terminar el subject con punto
- Usar el body para explicar QUÉ y POR QUÉ (no CÓMO)
- Commits atómicos (un propósito por commit)

❌ **DON'T:**
- "Fix stuff"
- "WIP"
- "asdfasdf"
- "Changes"
- "Update"
- Commits gigantes con muchos cambios sin relación

---

## 2.6 Estructura del Proyecto

### Árbol de Directorios

```
my-portfolio/
├── public/
│   ├── favicon.ico
│   └── images/              # Imágenes que no requieren import
│       └── og-image.png
├── src/
│   ├── assets/              # Recursos estáticos
│   │   ├── images/
│   │   │   ├── avatar.jpg
│   │   │   ├── hero-bg.jpg
│   │   │   └── projects/
│   │   │       ├── project1.png
│   │   │       ├── project2.png
│   │   │       └── project3.png
│   │   └── icons/           # Iconos personalizados (si los hay)
│   │       └── logo.svg
│   ├── components/          # Componentes React
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Layout.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Skills.jsx
│   │   │   └── Contact.jsx
│   │   └── ui/              # Componentes reutilizables
│   │       ├── Button.jsx
│   │       ├── ProjectCard.jsx
│   │       ├── SkillCard.jsx
│   │       └── SocialLinks.jsx
│   ├── data/                # Datos de la aplicación
│   │   ├── projectsData.js
│   │   ├── skillsData.js
│   │   └── personalInfo.js
│   ├── styles/              # Estilos CSS
│   │   ├── global.css
│   │   ├── variables.css    # Variables CSS (colores, fuentes)
│   │   ├── components/
│   │   │   ├── Header.css
│   │   │   ├── Hero.css
│   │   │   ├── About.css
│   │   │   ├── Projects.css
│   │   │   ├── Skills.css
│   │   │   ├── Contact.css
│   │   │   └── Footer.css
│   │   └── responsive.css   # Media queries globales
│   ├── utils/               # Funciones auxiliares
│   │   ├── emailService.js
│   │   └── validation.js
│   ├── App.jsx              # Componente principal
│   ├── App.css              # Estilos del App
│   └── main.jsx             # Punto de entrada
├── docs/                    # Documentación del proyecto
│   ├── PART1_SPRINT_PLANNING.md
│   ├── PART2_GIT_IMPLEMENTATION.md
│   ├── DAILY_STANDUP.md
│   ├── SPRINT_REVIEW.md
│   └── SPRINT_RETROSPECTIVE.md
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
├── index.html
└── README.md
```

### Descripción de Carpetas

**`public/`**: Archivos estáticos que se sirven directamente  
**`src/assets/`**: Imágenes, iconos y recursos que se importan en componentes  
**`src/components/`**: Todos los componentes React organizados por tipo  
**`src/data/`**: Archivos JavaScript con datos estructurados  
**`src/styles/`**: Archivos CSS organizados por componente  
**`src/utils/`**: Funciones helper y utilidades  
**`docs/`**: Documentación del proyecto y del sprint  

---

## 2.7 Archivo .gitignore

Ver archivo `.gitignore` en la raíz del proyecto.

Incluye:
- ✅ node_modules/
- ✅ dist/ y build/
- ✅ .env y variables de entorno
- ✅ Archivos del sistema operativo (.DS_Store, Thumbs.db)
- ✅ Archivos del IDE (.vscode/, .idea/)
- ✅ Logs y cache

---

## 2.8 README.md del Proyecto

Ver archivo `README.md` en la raíz del proyecto.

Incluye:
- ✅ Descripción del proyecto
- ✅ Tecnologías utilizadas
- ✅ Características principales
- ✅ Instrucciones de instalación
- ✅ Instrucciones de uso
- ✅ Scripts disponibles
- ✅ Estructura del proyecto
- ✅ Información de contacto del autor

---

## 2.9 Implementación - Tracking de Features

### Estado de Implementación por Historia

| # | Historia | Puntos | Branch | PR | Status |
|---|----------|--------|--------|----|----|
| 1 | Header y Navegación | 3 | feature/header-navigation | #1 | ⏳ Pendiente |
| 2 | Hero/Presentación | 5 | feature/hero-section | #2 | ⏳ Pendiente |
| 3 | Sobre Mí | 3 | feature/about-section | #3 | ⏳ Pendiente |
| 4 | Proyectos | 8 | feature/projects-section | #4 | ⏳ Pendiente |
| 5 | Habilidades | 5 | feature/skills-section | #5 | ⏳ Pendiente |
| 6 | Contacto | 5 | feature/contact-section | #6 | ⏳ Pendiente |
| 7 | Footer | 2 | feature/footer | #7 | ⏳ Pendiente |
| 8 | Responsive | 8 | feature/responsive-design | #8 | ⏳ Pendiente |

### Commits Realizados (se actualizará durante el desarrollo)

```bash
# Se listará el historial de commits aquí durante la implementación
git log --oneline --graph --all
```

### Pull Requests Creados

- [ ] PR #1: Feature - Header y Navegación
- [ ] PR #2: Feature - Hero Section
- [ ] PR #3: Feature - About Section
- [ ] PR #4: Feature - Projects Section
- [ ] PR #5: Feature - Skills Section
- [ ] PR #6: Feature - Contact Form
- [ ] PR #7: Feature - Footer
- [ ] PR #8: Feature - Responsive Design

---

## Comandos Git de Referencia Rápida

```powershell
# Ver estado
git status

# Ver branches
git branch -a

# Crear y cambiar a nueva branch
git checkout -b feature/nombre

# Cambiar de branch
git checkout nombre-branch

# Ver historial de commits
git log --oneline --graph

# Ver diferencias
git diff

# Agregar cambios
git add archivo
git add .

# Commit
git commit -m "mensaje"

# Push
git push origin nombre-branch

# Pull
git pull origin nombre-branch

# Merge
git merge nombre-branch

# Eliminar branch local
git branch -d nombre-branch

# Eliminar branch remoto
git push origin --delete nombre-branch

# Actualizar referencias remotas
git fetch --prune
```

---

**Última actualización:** [Fecha actual]
