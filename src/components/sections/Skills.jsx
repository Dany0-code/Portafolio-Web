import { skillsData } from '../../data/skillsData'
import '../../styles/components/Skills.css'

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Habilidades</h2>
        <p className="section-subtitle">
          Tecnologías y herramientas con las que trabajo
        </p>

        <div className="skills-container">
          {/* Frontend Skills */}
          <div className="skills-category">
            <h3 className="category-title">
              <span className="category-icon">💻</span>
              Frontend
            </h3>
            <div className="skills-grid">
              {skillsData.frontend.map((skill, index) => {
                const IconComponent = skill.icon
                return (
                  <div key={index} className="skill-card">
                    <div className="skill-icon" style={{ color: skill.color }}>
                      <IconComponent />
                    </div>
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Backend Skills */}
          <div className="skills-category">
            <h3 className="category-title">
              <span className="category-icon">⚙️</span>
              Backend
            </h3>
            <div className="skills-grid">
              {skillsData.backend.map((skill, index) => {
                const IconComponent = skill.icon
                return (
                  <div key={index} className="skill-card">
                    <div className="skill-icon" style={{ color: skill.color }}>
                      <IconComponent />
                    </div>
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Tools & Others */}
          <div className="skills-category">
            <h3 className="category-title">
              <span className="category-icon">🛠️</span>
              Herramientas
            </h3>
            <div className="skills-grid">
              {skillsData.tools.map((skill, index) => {
                const IconComponent = skill.icon
                return (
                  <div key={index} className="skill-card">
                    <div className="skill-icon" style={{ color: skill.color }}>
                      <IconComponent />
                    </div>
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
