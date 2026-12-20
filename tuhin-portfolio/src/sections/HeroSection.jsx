import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import Reveal from '../components/Reveal.jsx'

export default function HeroSection() {
  return (
    <section className="hero section-wrap" id="home">
      <Reveal className="hero-copy" distance={18}>
        <p className="eyebrow"><span className="status-dot" /> PYTHON FULL STACK DEVELOPER <span className="eyebrow-line" /></p>
        <h1>I build software<br />that <em>connects</em> systems.</h1>
        <p className="hero-intro">I’m {profile.name}, a developer working across Python, APIs, and React to make complex enterprise workflows work smoothly.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowDown size={16} /></a><a className="text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16} /></a></div>
      </Reveal>
      <div className="hero-portrait" aria-hidden="true" />
      <div className="hero-foot"><span>PUNE, INDIA</span><a href="#work">SCROLL TO EXPLORE <ArrowDown size={13} /></a></div>
    </section>
  )
}
