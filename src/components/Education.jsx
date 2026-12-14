import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { education } from '../data.js'

export default function Education() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] })

  return (
    <section className="section education" id="education">
      <div className="section__label mono">
        <span className="accent">03</span> / education
      </div>
      <div className="timeline" ref={ref}>
        <motion.div className="timeline__line" style={{ scaleY: scrollYProgress }} />
        {education.map((e, i) => (
          <motion.div
            key={e.title}
            className="timeline__item"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: i * 0.05 }}
          >
            <span className="timeline__dot" />
            <span className="mono timeline__when">{e.when}</span>
            <h3>{e.title}</h3>
            <p>{e.where}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
