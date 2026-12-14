import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const lines = [
  'booting jvm ............ ok',
  'connecting postgres .... ok',
  'warming redis cache .... ok',
  'starting kavindu.dev ... ready',
]

export default function Loader({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count < lines.length) {
      const t = setTimeout(() => setCount((c) => c + 1), 260)
      return () => clearTimeout(t)
    }
    const t = setTimeout(onDone, 380)
    return () => clearTimeout(t)
  }, [count, onDone])

  return (
    <motion.div
      className="loader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader__box mono">
        {lines.slice(0, count).map((l) => (
          <motion.div key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
            <span className="accent">›</span> {l}
          </motion.div>
        ))}
        <span className="caret" />
      </div>
      <motion.div
        className="loader__bar"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: count / lines.length }}
        transition={{ ease: 'easeOut' }}
      />
    </motion.div>
  )
}
