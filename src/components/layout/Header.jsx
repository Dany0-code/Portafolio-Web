import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import '../../styles/components/Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Detectar scroll para cambiar estilo del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'Inicio', to: 'hero' },
    { name: 'Sobre Mí', to: 'about' },
    { name: 'Proyectos', to: 'projects' },
    { name: 'Habilidades', to: 'skills' },
    { name: 'Contacto', to: 'contact' }
  ]

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        {/* Logo */}
        <div className="header-logo">
          <Link to="hero" smooth={true} duration={500} onClick={closeMobileMenu}>
            <span className="logo-text">&lt;TuNombre /&gt;</span>
          </Link>
        </div>

        {/* Navegación Desktop */}
        <nav className="header-nav desktop-nav">
          <ul className="nav-list">
            {menuItems.map((item, index) => (
              <li key={index} className="nav-item">
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  spy={true}
                  activeClass="active"
                  className="nav-link"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Botón Hamburguesa */}
        <button
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navegación Móvil */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-list">
            {menuItems.map((item, index) => (
              <li key={index} className="mobile-nav-item">
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Overlay para cerrar menú móvil */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
        )}
      </div>
    </header>
  )
}

export default Header
