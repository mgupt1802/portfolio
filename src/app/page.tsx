'use client'

import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Skills } from '@/components/Skills'
import { Projects } from '@/components/Projects'
import { Experience } from '@/components/Experience'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Navigation } from '@/components/Navigation'
import { BackgroundEffects } from '@/components/BackgroundEffects'
import { ScrollProgress } from '@/components/ScrollProgress'

export default function Home() {
  return (
    <>
      <BackgroundEffects />
      <ScrollProgress />
      <Navigation />
      <main className="relative z-10 min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}