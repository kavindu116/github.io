import { motion, useScroll, useSpring } from 'framer-motion'
import { profile } from '../data.js'

const links = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

export const scrollTo = (e, href) => {
  e.preventDefault()
  const el = document.querySelector(href)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <motion.header
      className="nav"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#top" className="nav__logo mono" onClick={(e) => scrollTo(e, '#top')}>
        <span className="accent">~/</span>kavindu
      </a>
      <nav className="nav__links">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={(e) => scrollTo(e, href)} className="nav__link">
            {label}
          </a>
        ))}
      </nav>
      <a className="nav__cta mono" href={profile.cv} download>
        CV ↓
      </a>
      <motion.div className="nav__progress" style={{ scaleX }} />
    </motion.header>
  )
}
