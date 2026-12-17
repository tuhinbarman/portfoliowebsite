import { experience } from '../data/portfolio.js'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function ExperienceSection() {
  return (
    <section className="experience-band" id="experience"><div className="section-wrap section-block">
      <SectionHeading eyebrow="EXPERIENCE" description="Working with product, engineering, and DevOps teams to deliver connected software for automotive clients.">Building with<br /><em>purpose and scale.</em></SectionHeading>
      {experience.map((role) => <Reveal className="experience-card" key={`${role.company}-${role.title}`}>
        <div className="experience-date">{role.period}</div>
        <div className="experience-main"><div className="experience-title"><h3>{role.title}</h3><span>{role.company}</span></div><ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul><div className="experience-tags">{role.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        <div className="experience-location">PUNE, IN</div>
      </Reveal>)}
    </div></section>
  )
}
