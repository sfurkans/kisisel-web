import { useEffect } from 'react'
import Intro from './components/Intro'
import Hakkimda from './components/Hakkimda'
import Skills from './components/Skills'
import Projects from './components/Projects'

export default function App() {
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'
  }, [])

  function handleIntroComplete() {
    document.body.style.overflow = ''
  }

  return (
    <>
      {/* Arka plan dokusu — nokta gridi + hafif grain */}
      <div className="bg-texture" aria-hidden="true" />
      <div className="bg-grain" aria-hidden="true" />

      <Intro onComplete={handleIntroComplete} />
      <main>
        <Hakkimda />
        <Skills />
        <Projects />
        
      </main>
    </>
  )
}
