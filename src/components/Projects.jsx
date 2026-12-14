import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { projects } from '../data.js'

// framed screenshot: wipes in, then the image settles from a slight zoom;
// on hover a browser shot scrolls a little to show more of the page
function Shot({ shot, title }) {
  const phone = shot.frame === 'phone'
  return (
    <motion.figure
      className={`shot shot--${shot.frame}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ hidden: { opacity: 0, y: 40, rotate: phone ? 4 : -1.5 }, show: { opacity: 1, y: 0, rotate: 0 } }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      data-hover
    >
      {phone ? (
        <span className="shot__notch" />
      ) : (
        <div className="shot__bar mono">
          <span className="dot r" /><span className="dot y" /><span className="dot g" />
          <span className="shot__url">{shot.label}</span>
        </div>
      )}
      <div className="shot__screen">
        <motion.img
          src={shot.src}
          alt={`${title} — ${shot.label}`}
          loading="lazy"
          variants={{ hidden: { scale: 1.15 }, show: { scale: 1 } }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <motion.span
        className="shot__shine"
        variants={{ hidden: { x: '-120%' }, show: { x: '120%' } }}
        transition={{ duration: 1.2, delay: 0.4, ease: 'easeInOut' }}
      />
    </motion.figure>
  )
}

function Card({ p, i, total, progress }) {
  // each card shrinks a little as the cards after it stack on top
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - i) * 0.035])
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, ${p.accent}22, transparent 60%)`

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <div className="stack__slot" style={{ top: `calc(90px + ${i * 22}px)` }}>
      <motion.article
        className="card"
        style={{ scale, '--accent': p.accent }}
        onPointerMove={onMove}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div className="card__spot" style={{ background: spotlight }} />
        <header className="card__head">
          <span className="card__id mono">{p.id}</span>
          <div>
            <h3 className="card__title">{p.title}</h3>
            <p className="card__kind mono">{p.kind}</p>
          </div>
          <div className="card__links">
            {p.links.map((l) => (
              <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" className="chip-link mono">
                {l.label} ↗
              </a>
            ))}
          </div>
        </header>
        <div className={`card__body ${p.shot ? 'has-shot' : ''}`}>
          <div className="card__text">
          <p className="card__blurb">{p.blurb}</p>
          <ul className="card__list">
            {p.highlights.map((h, k) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + k * 0.08 }}
              >
                {h}
              </motion.li>
            ))}
          </ul>
          </div>
          {p.shot && <Shot shot={p.shot} title={p.title} />}
        </div>
        <footer className="card__stack">
          {p.stack.map((s) => (
            <span key={s} className="tag mono">{s}</span>
          ))}
        </footer>
      </motion.article>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section className="section projects" id="work">
      <div className="section__label mono">
        <span className="accent">02</span> / selected work
      </div>
      <motion.h2
        className="section__title"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Things I've built <em>&amp; broken on purpose.</em>
      </motion.h2>
      <div className="stack" ref={ref}>
        {projects.map((p, i) => (
          <Card key={p.id} p={p} i={i} total={projects.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
