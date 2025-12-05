import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaDocker,
  FaFigma
} from 'react-icons/fa'

import {
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiExpress,
  SiTailwindcss,
  SiRedux,
  SiVite,
  SiNextdotjs,
  SiFirebase,
  SiVercel
} from 'react-icons/si'

export const skillsData = {
  frontend: [
    {
      name: "HTML5",
      icon: FaHtml5,
      level: "Aprendiendo",
      color: "#E34F26"
    },
    {
      name: "CSS3",
      icon: FaCss3Alt,
      level: "Aprendiendo",
      color: "#1572B6"
    },
    {
      name: "JavaScript",
      icon: FaJs,
      level: "Básico",
      color: "#F7DF1E"
    },
    {
      name: "React",
      icon: FaReact,
      level: "Básico",
      color: "#61DAFB"
    },
    {
      name: "Responsive Design",
      icon: FaCss3Alt,
      level: "Básico",
      color: "#06B6D4"
    },
    {
      name: "Vite",
      icon: SiVite,
      level: "Básico",
      color: "#646CFF"
    }
  ],
  
  backend: [
    {
      name: "Node.js",
      icon: FaNodeJs,
      level: "Básico",
      color: "#339933"
    },
    {
      name: "Express",
      icon: SiExpress,
      level: "Aprendiendo",
      color: "#000000"
    },
    {
      name: "APIs",
      icon: FaNodeJs,
      level: "Básico",
      color: "#47A248"
    },
    {
      name: "MongoDB",
      icon: SiMongodb,
      level: "Aprendiendo",
      color: "#47A248"
    }
  ],
  
  tools: [
    {
      name: "Git",
      icon: FaGitAlt,
      level: "Básico",
      color: "#F05032"
    },
    {
      name: "GitHub",
      icon: FaGithub,
      level: "Básico",
      color: "#181717"
    },
    {
      name: "VS Code",
      icon: FaFigma,
      level: "Intermedio",
      color: "#007ACC"
    },
    {
      name: "Chrome DevTools",
      icon: FaFigma,
      level: "Básico",
      color: "#4285F4"
    },
    {
      name: "NPM",
      icon: FaNodeJs,
      level: "Básico",
      color: "#CB3837"
    }
  ]
}

// Skills como lista simple (alternativa)
export const skillsList = [
  "HTML5", "CSS3", "JavaScript", "React", "Git", "GitHub",
  "Node.js", "Responsive Design", "VS Code", "Vite",
  "Aprendizaje Continuo", "Resolución de Problemas"
]
