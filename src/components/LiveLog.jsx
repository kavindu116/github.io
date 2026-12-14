import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a

const templates = [
  () => ({ lvl: 'http', msg: `POST /api/v1/bookings → 201`, ms: rnd(9, 28) }),
  () => ({ lvl: 'http', msg: `GET  /api/v1/slots?date=2026-12-${rnd(15, 28)} → 200`, ms: rnd(3, 12) }),
  () => ({ lvl: 'lock', msg: `pg_advisory_xact_lock(slot:${rnd(1000, 9999)}) acquired` }),
  () => ({ lvl: 'redis', msg: `HIT slots:doctor:${rnd(1, 40)}` }),
  () => ({ lvl: 'outbox', msg: `dispatched ${rnd(1, 6)} events (SKIP LOCKED)` }),
  () => ({ lvl: 'kafka', msg: `ticket.issued → partition ${rnd(0, 3)}` }),
  () => ({ lvl: 'amqp', msg: `notification.email acked` }),
  () => ({ lvl: 'http', msg: `POST /api/v1/bookings → 409 slot taken`, ms: rnd(6, 14), warn: true }),
  () => ({ lvl: 'health', msg: `/actuator/health UP` }),
]

const stamp = () => new Date().toTimeString().slice(0, 8)

export default function LiveLog() {
  const id = useRef(0)
  const [rows, setRows] = useState(() =>
    Array.from({ length: 5 }, () => ({ id: id.current++, t: stamp(), ...templates[rnd(0, 6)]() }))
  )

  useEffect(() => {
    const tick = setInterval(() => {
      setRows((r) => [...r.slice(-7), { id: id.current++, t: stamp(), ...templates[rnd(0, templates.length - 1)]() }])
    }, 1100)
    return () => clearInterval(tick)
  }, [])

  return (
    <div className="log mono" data-hover>
      <div className="log__head">
        <span className="dot r" /><span className="dot y" /><span className="dot g" />
        <span className="log__title">clinic-api · tail -f</span>
        <span className="log__live"><i /> live</span>
      </div>
      <div className="log__body">
        <AnimatePresence initial={false}>
          {rows.map((r) => (
            <motion.div
              key={r.id}
              layout
              className={`log__row ${r.warn ? 'warn' : ''}`}
              initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="log__t">{r.t}</span>
              <span className={`log__lvl lvl-${r.lvl}`}>{r.lvl}</span>
              <span className="log__msg">{r.msg}</span>
              {r.ms && <span className="log__ms">{r.ms}ms</span>}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
