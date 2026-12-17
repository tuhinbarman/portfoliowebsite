import { ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/portfolio.js'

export default function ContactSection() {
  return (
    <section className="contact-section"><div className="section-wrap contact-inner">
      <p className="eyebrow">GET IN TOUCH</p><h2>Let’s build something<br /><em>that makes a difference.</em></h2>
      <a className="button button-light" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17} /></a>
      <div className="contact-details"><span>{profile.location}</span><a href={`mailto:${profile.email}`}><Mail size={15} /> {profile.email}</a></div>
    </div></section>
  )
}
