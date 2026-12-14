import { motion, useScroll, useTransform } from 'framer-motion'
import { stack } from '../data.js'

export default function Marquee() {
  const { scrollYProgress } = useScroll()
  const skew = useTransform(scrollYProgress, [0, 1], [-2, 2])
  const items = [...stack, ...stack]
  return (
    <motion.div className="marquee" style={{ rotate: skew }} aria-label="Tech stack">
      <div className="marquee__track">
        {items.map((s, i) => (
          <span key={i} className="marquee__item">
            {s} <b>✦</b>
          </span>
        ))}
      </div>
    </motion.div>
  )
}
