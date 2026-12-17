import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import Reveal from '../components/Reveal.jsx'

function SystemsIllustration() {
  return (
    <Reveal className="hero-art" delay={0.50}>
      <div className="art-topline"><span>WORKING ACROSS SYSTEMS</span><span>PYTHON · REACT · CLOUD</span></div>
      <div className="system-map" role="img" aria-label="Illustrative diagram connecting an application, services, data, and integrations">
        <div className="map-orbit orbit-one" /><div className="map-orbit orbit-two" />
        <div className="map-node node-app"><span className="node-icon">UI</span><span>Application</span></div>
        <div className="map-node node-api"><span className="node-icon">API</span><span>Services</span></div>
        <div className="map-node node-data"><span className="node-icon">DB</span><span>Data</span></div>
        <div className="map-node node-sap"><span className="node-icon">↗</span><span>Integrations</span></div>
        <svg className="map-lines" viewBox="0 0 520 370" fill="none" aria-hidden="true"><path d="M125 112L257 185M390 112L270 185M130 284L255 202M395 280L270 202" /><circle cx="260" cy="193" r="6" /></svg>
        <div className="map-center"><span>END TO END</span><strong>Systems<br />that work.</strong></div>
      </div>
      <div className="art-caption"><span>ILLUSTRATIVE SYSTEM MAP</span></div>
    </Reveal>
  )
}

export default function HeroSection() {
  return (
    <section className="hero section-wrap" id="home">
      <Reveal className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> PYTHON FULL STACK DEVELOPER <span className="eyebrow-line" /></p>
        <h1>I build software<br />that <em>connects</em> systems.</h1>
        <p className="hero-intro">I’m {profile.name}, a developer working across Python, APIs, and React to make complex enterprise workflows work smoothly.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowDown size={16} /></a><a className="text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16} /></a></div>
      </Reveal>
      <SystemsIllustration />
      <div className="hero-foot"><span>PUNE, INDIA</span><a href="#work">SCROLL TO EXPLORE <ArrowDown size={13} /></a></div>
    </section>
  )
}
