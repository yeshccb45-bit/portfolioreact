import { skillCategories } from '../data/portfolioData'
import { SkillCategoryIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="section reveal">
      <div className="container">
        <SectionHeading
          index="04"
          title="Technical skills"
          description="Languages, frameworks, databases, cloud, IoT, and developer tools."
        />

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article className="skill-card" key={category.number}>
              <div className="skill-card-top">
                <div className="skill-icon-box">
                  <SkillCategoryIcon iconKey={category.iconKey} />
                </div>
                <span className="skill-number">{category.number}</span>
              </div>
              <h3>{category.title}</h3>
              <ul className="skill-tags" aria-label={`${category.title} skills`}>
                {category.skills.map((skill) => (
                  <li className="skill-tag" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
