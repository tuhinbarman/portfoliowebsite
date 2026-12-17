import { CodeXml, Contact, Mail } from 'lucide-react'
import { profile } from '../data/portfolio.js'

export default function SiteFooter() {
  return (
    <footer className="footer section-wrap">
      <a className="wordmark" href="#home">TB<span>.</span></a>
      <span>DESIGNED & BUILT WITH CARE</span>
      <div className="social-links">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Contact size={17} /></a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><CodeXml size={17} /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a>
      </div>
      <a className="back-top" href="#home">BACK TO TOP ↑</a>
    </footer>
  )
}
