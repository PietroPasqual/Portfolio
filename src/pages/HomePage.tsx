import { useRef } from 'react'
import { AboutTimeline } from '../components/sections/AboutTimeline'
import { Contact } from '../components/sections/Contact'
import { FeaturedProjects } from '../components/sections/FeaturedProjects'
import { Hero } from '../components/sections/Hero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useReveal } from '../hooks/useReveal'

export default function HomePage() {
  useDocumentTitle()
  const root = useRef<HTMLDivElement>(null)
  useReveal(root, 'home')

  return (
    <div ref={root}>
      <Hero />
      <FeaturedProjects />
      <AboutTimeline />
      <Contact />
    </div>
  )
}
