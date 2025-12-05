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
      name: "React",
      icon: FaReact,
      level: "Avanzado",
      color: "#61DAFB"
    },
    {
      name: "JavaScript",
      icon: FaJs,
      level: "Avanzado",
      color: "#F7DF1E"
    },
    {
      name: "TypeScript",
      icon: SiTypescript,
      level: "Intermedio",
      color: "#3178C6"
    },
    {
      name: "HTML5",
      icon: FaHtml5,
      level: "Avanzado",
      color: "#E34F26"
    },
    {
      name: "CSS3",
      icon: FaCss3Alt,
      level: "Avanzado",
      color: "#1572B6"
    },
    {
      name: "Tailwind CSS",
      icon: SiTailwindcss,
      level: "Intermedio",
      color: "#06B6D4"
    },
    {
      name: "Redux",
      icon: SiRedux,
      level: "Intermedio",
      color: "#764ABC"
    },
    {
      name: "Next.js",
      icon: SiNextdotjs,
      level: "Básico",
      color: "#000000"
    }
  ],
  
  backend: [
    {
      name: "Node.js",
      icon: FaNodeJs,
      level: "Avanzado",
      color: "#339933"
    },
    {
      name: "Express",
      icon: SiExpress,
      level: "Avanzado",
      color: "#000000"
    },
    {
      name: "MongoDB",
      icon: SiMongodb,
      level: "Intermedio",
      color: "#47A248"
    },
    {
      name: "PostgreSQL",
      icon: SiPostgresql,
      level: "Intermedio",
      color: "#4169E1"
    },
    {
      name: "Python",
      icon: FaPython,
      level: "Básico",
      color: "#3776AB"
    },
    {
      name: "Firebase",
      icon: SiFirebase,
      level: "Intermedio",
      color: "#FFCA28"
    }
  ],
  
  tools: [
    {
      name: "Git",
      icon: FaGitAlt,
      level: "Avanzado",
      color: "#F05032"
    },
    {
      name: "GitHub",
      icon: FaGithub,
      level: "Avanzado",
      color: "#181717"
    },
    {
      name: "Vite",
      icon: SiVite,
      level: "Intermedio",
      color: "#646CFF"
    },
    {
      name: "Docker",
      icon: FaDocker,
      level: "Básico",
      color: "#2496ED"
    },
    {
      name: "Figma",
      icon: FaFigma,
      level: "Intermedio",
      color: "#F24E1E"
    },
    {
      name: "Vercel",
      icon: SiVercel,
      level: "Intermedio",
      color: "#000000"
    }
  ]
}

// Skills como lista simple (alternativa)
export const skillsList = [
  "React", "JavaScript", "TypeScript", "HTML5", "CSS3",
  "Node.js", "Express", "MongoDB", "PostgreSQL",
  "Git", "GitHub", "Vite", "Tailwind CSS", "Redux",
  "REST API", "Responsive Design", "Scrum", "Agile"
]
