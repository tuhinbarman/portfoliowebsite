import { highlights } from '../data/portfolio.js'

export default function HighlightsSection() {
  return (
    <section className="proof-strip" aria-label="Professional highlights">
      <div className="proof-inner">{highlights.map((item) => <div className="proof-item" key={item.value}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
    </section>
  )
}
