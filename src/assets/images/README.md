# 📁 Guía de Imágenes

## 📸 ¿Qué imágenes necesitas?

### 1. **Tu Foto de Perfil**
- **Nombre del archivo:** `avatar.jpg` o `avatar.png`
- **Ubicación:** `/src/assets/images/avatar.jpg`
- **Tamaño recomendado:** 400x400px (cuadrada)
- **Formato:** JPG o PNG
- **Uso:** Aparece en la sección "Sobre Mí"

### 2. **Logo/Favicon** (Opcional)
- **Nombre del archivo:** `logo.png`
- **Ubicación:** `/src/assets/images/logo.png`
- **Tamaño:** 512x512px
- **Uso:** Icono del navegador

### 3. **Imágenes de Proyectos**
- **Ubicación:** `/src/assets/images/projects/`
- **Nombres sugeridos:** 
  - `project1.png` - Mi Portafolio
  - `project2.png` - Práctica HTML/CSS
  - `project3.png` - Ejercicios JavaScript
  - `project4.png` - Calculadora
  - `project5.png` - To-Do List
  - `project6.png` - Práctica Maquetación
- **Tamaño recomendado:** 800x600px
- **Formato:** JPG o PNG

## 📋 Cómo agregar las imágenes:

1. **Copia tus imágenes** a las carpetas correspondientes
2. **Renombra** los archivos según los nombres sugeridos arriba
3. Las rutas ya están configuradas en el código

## 💡 Tips:

- Si no tienes imágenes de proyectos, puedes usar capturas de pantalla
- Para la foto de perfil, usa una foto profesional o casual
- Puedes usar herramientas como [Canva](https://canva.com) para crear imágenes
- O usar placeholders temporales de [Unsplash](https://unsplash.com)

## ⚠️ Importante:

Si cambias los nombres de los archivos, deberás actualizar las rutas en:
- `src/data/projectsData.js` (para proyectos)
- `src/components/sections/About.jsx` (para avatar)
