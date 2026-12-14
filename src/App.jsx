import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [booted, setBooted] = useState(false)

  // smooth scrolling (skipped when the user prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    window.__lenis = lenis
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = booted ? '' : 'hidden'
  }, [booted])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!booted && <Loader onDone={() => setBooted(true)} />}</AnimatePresence>
      <Cursor />
      <Nav />
      <main>
        <Hero ready={booted} />
        <Marquee />
        <About />
        <Projects />
        <Education />
        <Contact />
      </main>
    </MotionConfig>
  )
}
