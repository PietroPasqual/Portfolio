import { AboutTimeline } from '../components/sections/AboutTimeline'
import { Contact } from '../components/sections/Contact'
import { FeaturedProjects } from '../components/sections/FeaturedProjects'
import { Hero } from '../components/sections/Hero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <FeaturedProjects />
      <AboutTimeline />
      <Contact />
    </>
  )
}
