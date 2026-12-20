import Reveal from '../components/Reveal.jsx'
import { highlights } from '../data/portfolio.js'

export default function HighlightsSection() {
  return (
    <section className="proof-strip" aria-label="Professional highlights">
      <div className="proof-inner">{highlights.map((item, index) => <Reveal className="proof-item" delay={index * 0.08} key={item.value}><strong>{item.value}</strong><span>{item.label}</span></Reveal>)}</div>
    </section>
  )
}
