import { useState } from 'react'
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'
import emailjs from 'emailjs-com'
import { personalInfo } from '../../data/personalInfo'
import '../../styles/components/Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState({
    type: '', // 'success', 'error', ''
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setStatus({ type: 'error', message: 'Por favor ingresa tu nombre' })
      return false
    }
    if (!formData.email.trim()) {
      setStatus({ type: 'error', message: 'Por favor ingresa tu email' })
      return false
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({ type: 'error', message: 'Por favor ingresa un email válido' })
      return false
    }
    if (!formData.message.trim()) {
      setStatus({ type: 'error', message: 'Por favor ingresa un mensaje' })
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    // Configuración de EmailJS (reemplazar con tus credenciales)
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

    try {
      // Simular envío si no hay credenciales configuradas
      if (serviceID === 'YOUR_SERVICE_ID') {
        await new Promise(resolve => setTimeout(resolve, 1500))
        console.log('Form data:', formData)
        setStatus({
          type: 'success',
          message: '¡Mensaje enviado con éxito! Te contactaré pronto.'
        })
      } else {
        // Envío real con EmailJS
        await emailjs.send(
          serviceID,
          templateID,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_name: personalInfo.name
          },
          publicKey
        )
        setStatus({
          type: 'success',
          message: '¡Mensaje enviado con éxito! Te contactaré pronto.'
        })
      }

      // Limpiar formulario
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('Error al enviar mensaje:', error)
      setStatus({
        type: 'error',
        message: 'Hubo un error al enviar el mensaje. Por favor intenta nuevamente.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Contáctame</h2>
        <p className="section-subtitle">
          ¿Tienes un proyecto en mente? ¡Hablemos!
        </p>

        <div className="contact-container">
          {/* Información de contacto */}
          <div className="contact-info">
            <h3>Información de Contacto</h3>
            <p className="contact-text">
              Estoy disponible para freelance, colaboraciones o simplemente para charlar sobre proyectos interesantes.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <h4>Ubicación</h4>
                  <p>{personalInfo.location}</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">💼</span>
                <div>
                  <h4>Disponibilidad</h4>
                  <p>Disponible para proyectos</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tu mensaje..."
                rows="6"
                disabled={isSubmitting}
              />
            </div>

            {/* Estado del mensaje */}
            {status.message && (
              <div className={`form-status ${status.type}`}>
                {status.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                <span>{status.message}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                'Enviando...'
              ) : (
                <>
                  <FaPaperPlane />
                  Enviar Mensaje
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
