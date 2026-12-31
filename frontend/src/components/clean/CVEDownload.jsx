import { useState, useCallback } from 'react'
import axios from 'axios'

export default function CVEDownload() {
  const [status, setStatus] = useState('idle') // idle | downloading | done | error

  const handleDownload = useCallback(async () => {
    setStatus('downloading')
    try {
      const res = await axios.get('/api/resume', { responseType: 'blob' })
      const url = URL.createObjectURL(new Blob([res.data], { type: 'text/markdown' }))
      const a = document.createElement('a')
      a.href = url
      a.download = 'CVE-2026-CORE-security-advisory.md'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      setStatus('done')
      setTimeout(() => setStatus('idle'), 3000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }, [])

  const labels = {
    idle: 'Download CVE Advisory (.md)',
    downloading: 'Preparing bulletin...',
    done: 'Advisory downloaded',
    error: 'Server offline — start Express on :5000',
  }

  return (
    <div className="paper-advisory-box">
      <div>
        <div className="paper-tag">Special Bulletin · CVE-2026-CORE</div>
        <h3 style={{ margin: '0 0 0.4rem', fontFamily: 'var(--font-masthead)', fontSize: '1.35rem', fontWeight: 800, lineHeight: 1.18 }}>
          Curriculum Vitae as a Security Advisory
        </h3>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
          Issued in MITRE CVE format: capabilities as exploit vectors, deployed projects as proof of concept,
          and academic records as institutional verification.
        </p>
      </div>

      <div className="paper-advisory-code">
        <div>Severity   : CRITICAL (CVSS 10.0)</div>
        <div>Vector     : AV:N/AC:L/PR:N/UI:R/S:C</div>
        <div>Remediation: Retain candidate promptly</div>
      </div>

      <div>
        <button
          id="cve-download-btn"
          type="button"
          className="press-btn press-btn-accent"
          onClick={handleDownload}
          disabled={status === 'downloading'}
        >
          {labels[status]}
        </button>
      </div>
    </div>
  )
}
