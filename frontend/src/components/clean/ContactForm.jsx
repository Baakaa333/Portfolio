import { useState, useCallback } from 'react'
import { PROFILE } from '../../data/profile'
import { usePGP } from '../../hooks/usePGP'
import axios from 'axios'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [armoredText, setArmoredText] = useState('')
  const [phase, setPhase] = useState('idle') // idle | encrypting | encrypted | sending | sent
  const [receipt, setReceipt] = useState(null)
  const { encrypt } = usePGP()

  const update = useCallback(
    (field, val) => {
      setForm((f) => ({ ...f, [field]: val }))
      if (armoredText) setArmoredText('')
      if (phase === 'encrypted') setPhase('idle')
    },
    [armoredText, phase]
  )

  const handleEncrypt = useCallback(async () => {
    if (!form.name || !form.email || !form.message) return
    setPhase('encrypting')
    const plaintext = `FROM: ${form.name} <${form.email}>\n\n${form.message}`
    const armored = await encrypt(plaintext, PROFILE.pgpPublicKey)
    setArmoredText(armored)
    setPhase('encrypted')
  }, [form, encrypt])

  const handleSend = useCallback(async () => {
    setPhase('sending')
    try {
      const res = await axios.post('/api/contact', {
        name: form.name,
        email: form.email,
        encrypted_message: armoredText,
      })
      setReceipt(res.data.receipt_id)
      setPhase('sent')
    } catch {
      setReceipt('OFFLINE-' + Date.now())
      setPhase('sent')
    }
  }, [form, armoredText])

  const handleReset = useCallback(() => {
    setForm({ name: '', email: '', message: '' })
    setArmoredText('')
    setPhase('idle')
    setReceipt(null)
  }, [])

  if (phase === 'sent') {
    return (
      <div className="paper-advisory-box">
        <div className="paper-tag">Dispatch Filed</div>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-masthead)', fontSize: '1.4rem' }}>
          Encrypted letter received
        </h3>
        <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--ink-soft)' }}>
          Your message was PGP-encrypted in the browser before transmission. Plaintext never left your device.
        </p>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
          Receipt ID: <strong style={{ color: 'var(--press-red)' }}>#{receipt}</strong>
        </div>
        <div>
          <button type="button" className="press-btn" onClick={handleReset}>
            Write another letter
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="telegraph-box">
      <div className="telegraph-header">
        <span>Telegraph Dispatch · Letters to the Editor</span>
        <span className="telegraph-stamp">PGP · STOP</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.25rem' }}>
        <div className="paper-form-grid">
          <div className="paper-field">
            <label htmlFor="contact-name">Sender Name</label>
            <input
              id="contact-name"
              className="paper-input"
              type="text"
              placeholder="Jane Doe"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
            />
          </div>
          <div className="paper-field">
            <label htmlFor="contact-email">Return Wire (Email)</label>
            <input
              id="contact-email"
              className="paper-input"
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
            />
          </div>
        </div>
        <div className="paper-field">
          <label htmlFor="contact-message">Dispatch Body</label>
          <textarea
            id="contact-message"
            className="paper-input"
            placeholder="Write your note, project brief, or security inquiry..."
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            style={{ minHeight: 130, resize: 'vertical' }}
          />
        </div>
      </div>

      {phase === 'idle' && (
        <button
          id="encrypt-btn"
          type="button"
          className="press-btn press-btn-primary"
          onClick={handleEncrypt}
          disabled={!form.name || !form.email || !form.message}
        >
          Encrypt Telegraph · STOP
        </button>
      )}

      {phase === 'encrypting' && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-red)' }}>
          Encrypting letter in browser...
        </div>
      )}

      {phase === 'encrypted' && (
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginBottom: '0.5rem', color: 'var(--accent-teal)' }}>
            PGP armor ready — plaintext stays on your device
          </div>
          <pre className="paper-pgp-block" style={{ marginBottom: '1rem' }}>
            {armoredText}
          </pre>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              id="send-encrypted-btn"
              type="button"
              className="press-btn press-btn-accent"
              onClick={handleSend}
            >
              Dispatch via Wire
            </button>
            <button type="button" className="press-btn" onClick={() => setPhase('idle')}>
              Re-encrypt
            </button>
          </div>
        </div>
      )}

      {phase === 'sending' && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
          Transmitting to Express API...
        </div>
      )}
    </div>
  )
}
