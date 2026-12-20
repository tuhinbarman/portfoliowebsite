import Reveal from '../components/Reveal.jsx'
import { Award } from 'lucide-react'
import { achievements } from '../data/portfolio.js'

export default function AchievementsSection() {
  return (
    <section className="recognition section-wrap" aria-labelledby="recognition-title">
      <div className="recognition-label"><p className="eyebrow">RECOGNITION</p><h2 id="recognition-title">Good work<br /><em>gets noticed.</em></h2></div>
      {achievements.map((achievement) => <Reveal className="recognition-card" key={achievement.title}><Award className="award-icon" size={23} /><div><h3>{achievement.title}</h3><p>{achievement.description}</p></div></Reveal>)}
    </section>
  )
}
