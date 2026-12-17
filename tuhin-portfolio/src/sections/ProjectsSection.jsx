import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import Reveal from '../components/Reveal.jsx'
import ProjectVisual from '../components/ProjectVisual.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

export default function ProjectsSection() {
  return (
    <section className="section-wrap section-block" id="work">
      <SectionHeading eyebrow="SELECTED WORK" description="A closer look at enterprise applications I’ve helped build, from service APIs to interfaces and integrations.">Engineering for<br /><em>real-world workflows.</em></SectionHeading>
      <div className="project-list">{projects.map((project, index) => <Reveal className="project-card" key={project.id} delay={index * 0.08}>
        <ProjectVisual type={project.visual} />
        <div className="project-content">
          <div className="project-meta"><span>ENTERPRISE APPLICATION</span><span>{project.system}</span></div>
          <h3>{project.name}</h3><p className="project-summary">{project.summary}</p>
          <div className="project-outcome"><ArrowUpRight className="outcome-mark" size={15} /><p>{project.outcome}</p></div>
          <ul className="tag-list">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </div>
      </Reveal>)}</div>
    </section>
  )
}
