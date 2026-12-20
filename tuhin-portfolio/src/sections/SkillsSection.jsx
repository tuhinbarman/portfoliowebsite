import { education, skills } from '../data/portfolio.js'
import Reveal from '../components/Reveal.jsx'

function EducationCard() {
  return (
    <Reveal className="education-card">
      <span className="eyebrow">EDUCATION</span>
      <h3>{education.degree}</h3><p>{education.school}</p>
      <span className="education-meta">{education.period} <i>·</i> CGPA {education.cgpa}</span>
    </Reveal>
  )
}

export default function SkillsSection() {
  return (
    <section className="section-wrap section-block" id="about"><div className="about-grid">
      <div><p className="eyebrow">TOOLKIT & BACKGROUND</p><h2>Tools for<br /><em>thoughtful systems.</em></h2><p className="about-copy">My work spans backend services, product interfaces, data, and cloud infrastructure. I enjoy connecting those layers into software that helps teams get work done.</p><EducationCard /></div>
      <div className="skill-groups">{skills.map((group, index) => <Reveal className="skill-group" key={group.name} delay={index * 0.06}><div className="skill-label"><h3>{group.name}</h3></div><ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul></Reveal>)}</div>
    </div></section>
  )
}
