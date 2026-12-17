import PageLayout from './layouts/PageLayout.jsx'
import HeroSection from './sections/HeroSection.jsx'
import HighlightsSection from './sections/HighlightsSection.jsx'
import ProjectsSection from './sections/ProjectsSection.jsx'
import ExperienceSection from './sections/ExperienceSection.jsx'
import SkillsSection from './sections/SkillsSection.jsx'
import AchievementsSection from './sections/AchievementsSection.jsx'
import ContactSection from './sections/ContactSection.jsx'
import './App.css'

export default function App() {
  return (
    <PageLayout>
      <HeroSection />
      <HighlightsSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <AchievementsSection />
      <ContactSection />
    </PageLayout>
  )
}
