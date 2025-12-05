import { FaGithub, FaCode, FaArrowDown } from 'react-icons/fa'
import { Link } from 'react-scroll'
import { personalInfo } from '../../data/personalInfo'
import '../../styles/components/Hero.css'
import fotoProfile from '../../assets/images/foto.jpg'

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="container hero-container">
        <div className="hero-content">
          {/* Saludo */}
          <p className="hero-greeting">Hola! 👋 Soy</p>
          
          {/* Nombre */}
          <h1 className="hero-title">
            <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          
          {/* Título/Rol */}
          <h2 className="hero-subtitle">{personalInfo.title}</h2>
          
          {/* Descripción breve */}
          <p className="hero-description">
            {personalInfo.bio}
          </p>
          
          {/* Botones CTA */}
          <div className="hero-cta">
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="btn btn-primary"
            >
              Contáctame
            </Link>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-80}
              className="btn btn-outline"
            >
              Ver Proyectos
            </Link>
          </div>
          
          {/* Enlaces rápidos redes sociales */}
          <div className="hero-social">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={personalInfo.social.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              aria-label="Portfolio Repository"
            >
              <FaCode />
            </a>
          </div>
        </div>
        
        {/* Avatar/Imagen */}
        <div className="hero-image">
          <div className="image-wrapper">
            <img
              src={fotoProfile}
              alt={personalInfo.name}
              className="avatar-img"
            />
            <div className="image-blob"></div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <Link to="about" smooth={true} duration={500} offset={-80}>
          <FaArrowDown className="scroll-icon" />
        </Link>
      </div>
    </section>
  )
}

export default Hero
