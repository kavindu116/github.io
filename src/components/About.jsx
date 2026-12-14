import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data.js'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <span className="reveal-word">
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  )
}

const facts = [
  ['Focus', 'Backend & system design'],
  ['Stacks', 'Spring Boot · Jakarta EE'],
  ['Based in', profile.location],
  ['Studying', 'BSc (Hons) SE · final year'],
]

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = profile.about.split(' ')
  const [photoOk, setPhotoOk] = useState(true)

  return (
    <section className="section about" id="about">
      <div className="section__label mono">
        <span className="accent">01</span> / about
      </div>
      <div className="about__grid">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        <motion.div
          className="about__photo"
          variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, show: { clipPath: 'inset(0% 0 0 0)' } }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          data-hover
        >
          {photoOk ? (
            <img src={profile.photo} alt={`${profile.name} ${profile.surname}`} onError={() => setPhotoOk(false)} />
          ) : (
            <div className="about__initials">KL</div>
          )}
          <div className="about__photo-tag mono">java --version → 21</div>
        </motion.div>
        </motion.div>
        <div>
          <p className="about__text" ref={ref}>
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>
          <div className="facts">
            {facts.map(([k, v], i) => (
              <motion.div
                key={k}
                className="fact"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
              >
                <span className="mono fact__k">{k}</span>
                <span className="fact__v">{v}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
