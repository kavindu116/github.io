import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { profile } from '../data.js'

function Magnetic({ children, ...props }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.a ref={ref} style={{ x, y }} onPointerMove={move} onPointerLeave={leave} {...props}>
      {children}
    </motion.a>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <section className="section contact" id="contact">
      <div className="section__label mono">
        <span className="accent">04</span> / contact
      </div>
      <motion.h2 className="contact__title" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        {["Let's", 'build', 'something', 'reliable.'].map((w, i) => (
          <span className="split__mask" key={w}>
            <motion.span
              className="split__ch"
              variants={{ hidden: { y: '110%' }, show: { y: '0%' } }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}&nbsp;
            </motion.span>
          </span>
        ))}
      </motion.h2>
      <div className="contact__row">
        <Magnetic className="big-btn" href={`mailto:${profile.email}`}>
          Say hello
        </Magnetic>
        <div className="contact__side">
          <button className="copy mono" onClick={copy}>
            {copied ? '✓ copied to clipboard' : profile.email}
          </button>
          <div className="contact__links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.cv} download>Download CV ↓</a>
          </div>
        </div>
      </div>
      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.name} {profile.surname}</span>
        <span>built with React + Framer Motion</span>
      </footer>
    </section>
  )
}
