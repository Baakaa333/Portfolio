import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// ── Tor relay nodes ────────────────────────────────────────────────────────
const RELAYS = [
  { id: 1, country: 'NL', city: 'Amsterdam',  ip: '185.220.101.47', type: 'Guard',  latency: 42  },
  { id: 2, country: 'DE', city: 'Frankfurt',  ip: '45.141.215.111', type: 'Middle', latency: 78  },
  { id: 3, country: 'RO', city: 'Bucharest',  ip: '193.11.114.32',  type: 'Exit',   latency: 131 },
]

const TOR_LOG_LINES = [
  { delay: 200,  text: '[notice] Tor 0.4.8.12 running on Linux.', color: '#6b7280' },
  { delay: 600,  text: '[notice] Read configuration file "/etc/tor/torrc".', color: '#6b7280' },
  { delay: 1000, text: '[notice] Opening Socks listener on 127.0.0.1:9050.', color: '#6b7280' },
  { delay: 1400, text: '[notice] Bootstrapped 5% (conn): Connecting to a relay.', color: '#7c3aed' },
  { delay: 1900, text: '[notice] Bootstrapped 14% (handshake): Handshaking with a relay.', color: '#7c3aed' },
  { delay: 2400, text: '[notice] Bootstrapped 25% (done_handshake): Handshake done.', color: '#7c3aed' },
  { delay: 2900, text: '[notice] Bootstrapped 45% (requesting_descriptors): Asking for consensus.', color: '#7c3aed' },
  { delay: 3400, text: '[notice] Bootstrapped 61% (loading_descriptors): Loading relay descriptors.', color: '#7c3aed' },
  { delay: 3900, text: '[notice] Bootstrapped 72% (enough_dirinfo): Loaded enough directory info.', color: '#7c3aed' },
  { delay: 4400, text: '[notice] Bootstrapped 80% (ap_conn): Connecting to a relay to build circuits.', color: '#9333ea' },
  { delay: 4900, text: '[notice] Bootstrapped 90% (circuit_create): Establishing a Tor circuit.', color: '#9333ea' },
  { delay: 5400, text: '[notice] Bootstrapped 100% (done): Done.', color: '#10b981' },
  { delay: 5800, text: '[notice] Now listening on Socks port 9050.', color: '#10b981' },
  { delay: 6100, text: `[notice] Circuit established. Route: ${RELAYS.map(r => r.city).join(' → ')}`, color: '#10b981' },
]



// ── Phase 1: Tor Connection Loading ────────────────────────────────────────
function TorConnecting({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [lines, setLines] = useState([])
  const logRef = useRef(null)

  useEffect(() => {
    const timers = []
    TOR_LOG_LINES.forEach(l => {
      timers.push(setTimeout(() => {
        setLines(prev => [...prev, l])
        if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
      }, l.delay))
    })

    const progTimer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(progTimer); return 100 }
        return Math.min(p + 0.7, 100)
      })
    }, 45)

    timers.push(setTimeout(onDone, 7000))
    return () => { timers.forEach(clearTimeout); clearInterval(progTimer) }
  }, [onDone])

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#050010',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'JetBrains Mono', monospace",
      zIndex: 1000,
    }}>
      {/* Tor onion logo */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        style={{ marginBottom: '2rem', fontSize: '4rem', filter: 'drop-shadow(0 0 20px rgba(124,58,237,0.8))' }}
      >
        🧅
      </motion.div>

      <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#a78bfa', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>
        Connecting to the Tor Network...
      </div>
      <div style={{ fontSize: '0.8125rem', color: '#6b7280', marginBottom: '2rem' }}>
        Establishing anonymous circuit through 3 relay nodes
      </div>

      {/* Progress bar */}
      <div style={{ width: 380, height: 8, background: '#1a0030', borderRadius: 99, overflow: 'hidden', marginBottom: '1rem', border: '1px solid rgba(124,58,237,0.3)' }}>
        <motion.div style={{
          height: '100%', borderRadius: 99,
          background: 'linear-gradient(90deg, #7c3aed, #a855f7, #9333ea)',
          boxShadow: '0 0 12px rgba(168,85,247,0.6)',
          width: `${progress}%`,
          transition: 'width 50ms linear',
        }} />
      </div>

      <div style={{ fontSize: '0.75rem', color: '#7c3aed', marginBottom: '2rem' }}>
        {Math.floor(progress)}% — {progress < 100 ? 'Building circuit...' : 'Circuit established.'}
      </div>

      {/* Relay hops */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
        <div style={{ fontSize: '0.7rem', color: '#4b5563', fontStyle: 'italic' }}>YOU</div>
        {RELAYS.map((relay, i) => (
          <React.Fragment key={relay.id}>
            <motion.div
              style={{ color: progress > 30 + i * 25 ? '#7c3aed' : '#1f1f1f', fontSize: '0.9rem' }}
              animate={progress > 30 + i * 25 ? { opacity: [1, 0.4, 1] } : { opacity: 0.2 }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >▶</motion.div>
            <motion.div
              style={{
                background: progress > 30 + i * 25 ? 'rgba(124,58,237,0.15)' : '#0a0010',
                border: `1px solid ${progress > 30 + i * 25 ? '#7c3aed' : '#1f1f1f'}`,
                borderRadius: 8, padding: '0.375rem 0.625rem', textAlign: 'center', minWidth: 80,
                transition: 'all 0.5s ease',
              }}
            >
              <div style={{ fontSize: '0.65rem', color: progress > 30 + i * 25 ? '#a78bfa' : '#374151', fontWeight: 700 }}>
                [{relay.type}]
              </div>
              <div style={{ fontSize: '0.6rem', color: '#6b7280' }}>{relay.city}</div>
              <div style={{ fontSize: '0.55rem', color: '#374151' }}>{relay.latency}ms</div>
            </motion.div>
          </React.Fragment>
        ))}
        <motion.div
          style={{ color: progress >= 100 ? '#10b981' : '#1f1f1f', fontSize: '0.9rem' }}
          animate={progress >= 100 ? { opacity: [1, 0.4, 1] } : { opacity: 0.2 }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >▶</motion.div>
        <div style={{ fontSize: '0.7rem', color: progress >= 100 ? '#10b981' : '#4b5563', fontStyle: 'italic' }}>DEST</div>
      </div>

      {/* Log window */}
      <div ref={logRef} style={{
        width: 520, height: 140, overflow: 'auto', background: '#0a0010',
        border: '1px solid #1f1050', borderRadius: 8, padding: '0.75rem 1rem',
        scrollbarWidth: 'none',
      }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontSize: '0.65rem', color: l.color, lineHeight: 1.8 }}>{l.text}</div>
        ))}
        {progress < 100 && <span style={{ color: '#7c3aed', animation: 'none' }}>█</span>}
      </div>
    </div>
  )
}

// ── Main export (goes straight from Tor connecting to OS boot) ─────────────
export default function TorBootSequence({ onComplete }) {
  return <TorConnecting onDone={onComplete} />
}
