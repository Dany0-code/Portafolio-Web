import { personalInfo } from '../../data/personalInfo'
import '../../styles/components/About.css'
import fotoProfile from '../../assets/images/foto.jpg'

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">Sobre Mí</h2>
        
        <div className="about-content">
          {/* Imagen */}
          <div className="about-image">
            <div className="about-image-wrapper">
              <img
                src={fotoProfile}
                alt={personalInfo.name}
                className="about-img"
              />
            </div>
          </div>
          
          {/* Información */}
          <div className="about-info">
            <p className="about-description">
              {personalInfo.about.description}
            </p>
            
            {/* Intereses */}
            <div className="about-interests">
              <h3>Intereses</h3>
              <div className="interests-grid">
                {personalInfo.about.interests.map((interest, index) => (
                  <div key={index} className="interest-item">
                    <span>▹</span> {interest}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Educación */}
            {personalInfo.about.education && personalInfo.about.education.length > 0 && (
              <div className="about-education">
                <h3>Educación</h3>
                {personalInfo.about.education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <h4>{edu.degree}</h4>
                    <p>{edu.institution}</p>
                    <span className="education-year">{edu.year}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
