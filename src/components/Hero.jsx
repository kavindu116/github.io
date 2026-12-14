import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import NetworkCanvas from './NetworkCanvas.jsx'
import LiveLog from './LiveLog.jsx'
import { profile } from '../data.js'
import { scrollTo } from './Nav.jsx'

const ease = [0.22, 1, 0.36, 1]

function SplitWord({ text, delay, ready, className }) {
  return (
    <span className={`split ${className || ''}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <span className="split__mask" key={i} aria-hidden="true">
          <motion.span
            className="split__ch"
            initial={{ y: '110%', rotate: 8 }}
            animate={ready ? { y: '0%', rotate: 0 } : {}}
            transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function RoleCycler({ ready }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="roles">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: 24, opacity: 0 }}
          animate={ready ? { y: 0, opacity: 1 } : {}}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const fade = (d) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay: d, ease },
  })

  return (
    <section className="hero" id="top" ref={ref}>
      <NetworkCanvas />
      <div className="hero__vignette" />
      <motion.div className="hero__inner" style={{ y, opacity }}>
        <div className="hero__left">
          <motion.p className="eyebrow mono" {...fade(0.1)}>
            <span className="pulse" /> {profile.status}
          </motion.p>
          <h1 className="hero__name">
            <SplitWord text={profile.name} delay={0.2} ready={ready} />
            <SplitWord text={profile.surname} delay={0.45} ready={ready} className="outline" />
          </h1>
          <motion.p className="hero__role" {...fade(0.9)}>
            <span className="mono accent">&gt;</span> <RoleCycler ready={ready} />
          </motion.p>
          <motion.p className="hero__lede" {...fade(1.05)}>
            I design backends that stay correct under pressure: concurrent bookings,
            event-driven pipelines and APIs tested against the real thing.
          </motion.p>
          <motion.div className="hero__actions" {...fade(1.2)}>
            <a href="#work" className="btn btn--solid" onClick={(e) => scrollTo(e, '#work')}>
              See my work <span>→</span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
              GitHub ↗
            </a>
          </motion.div>
        </div>
        <motion.div
          className="hero__right"
          initial={{ opacity: 0, x: 40, rotateY: -12 }}
          animate={ready ? { opacity: 1, x: 0, rotateY: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.7, ease }}
        >
          <LiveLog />
        </motion.div>
      </motion.div>
      <motion.div className="scroll-hint mono" {...fade(1.6)}>
        <span>scroll</span>
        <motion.i animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} />
      </motion.div>
    </section>
  )
}
