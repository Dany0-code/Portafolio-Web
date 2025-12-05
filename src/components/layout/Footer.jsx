import { FaGithub, FaEnvelope, FaCode } from 'react-icons/fa'
import { personalInfo } from '../../data/personalInfo'
import '../../styles/components/Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Redes sociales */}
        <div className="footer-social">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href={personalInfo.social.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Portfolio Repository"
          >
            <FaCode />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="social-link"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>

        {/* Copyright */}
        <div className="footer-copyright">
          <p>
            © {currentYear} <span className="text-gradient">{personalInfo.name}</span>. 
            Todos los derechos reservados.
          </p>
          <p className="footer-subtitle">
            Desarrollado con ❤️ usando React y Vite
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
