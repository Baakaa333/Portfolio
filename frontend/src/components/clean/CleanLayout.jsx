import { useState, useEffect, useCallback, useRef } from 'react'
import axios from 'axios'
import { PROFILE as LOCAL_PROFILE } from '../../data/profile'
import ContactForm from './ContactForm'
import CVEDownload from './CVEDownload'

const TODAY_LABEL = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

const PAGES = [
  { id: 'front-page', label: 'Front Page', section: 'Page 1 · Lead Story' },
  { id: 'projects', label: 'Projects', section: 'Page 2 · Section A' },
  { id: 'skills', label: 'Skills & Career', section: 'Page 3 · Section B' },
  { id: 'labs', label: 'Security Labs', section: 'Page 4 · Section C' },
  { id: 'code-press', label: 'Code Press', section: 'Page 5 · Section D' },
  { id: 'contact', label: 'Contact & CVE', section: 'Page 6 · Section E' },
]

const TURN_MS = 680

function getInitialPageIndex() {
  const hash = window.location.hash.replace('#', '')
  const idx = PAGES.findIndex((p) => p.id === hash)
  return idx >= 0 ? idx : 0
}

export default function CleanLayout({ typedSoFar = '' }) {
  const [profile, setProfile] = useState(LOCAL_PROFILE)
  const [apiOnline, setApiOnline] = useState(false)
  const [activeSnippetIdx, setActiveSnippetIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  const [pageIdx, setPageIdx] = useState(getInitialPageIndex)
  const [turnState, setTurnState] = useState(null) // { fromIdx, direction, key }
  const turnTimerRef = useRef(null)

  useEffect(() => {
    let active = true
    axios
      .get('/api/profile')
      .then((res) => {
        if (!active || !res.data?.meta) return
        setProfile((prev) => ({
          ...prev,
          ...res.data,
          roles: res.data.roles?.length ? res.data.roles : prev.roles,
          skillCategories: res.data.skillCategories?.length
            ? res.data.skillCategories
            : prev.skillCategories,
          labs: res.data.labs?.length ? res.data.labs : prev.labs,
          codeSnippets: res.data.codeSnippets?.length
            ? res.data.codeSnippets
            : prev.codeSnippets,
        }))
        setApiOnline(true)
      })
      .catch(() => {
        if (active) setApiOnline(false)
      })
    return () => {
      active = false
    }
  }, [])

  const goToPage = useCallback(
    (nextIdx) => {
      if (nextIdx < 0 || nextIdx >= PAGES.length || nextIdx === pageIdx) return
      if (turnTimerRef.current) clearTimeout(turnTimerRef.current)

      const direction = nextIdx > pageIdx ? 'forward' : 'backward'
      setTurnState({ fromIdx: pageIdx, direction, key: Date.now() })
      setPageIdx(nextIdx)
      window.history.replaceState(null, '', `#${PAGES[nextIdx].id}`)
      window.scrollTo({ top: 0, behavior: 'smooth' })

      turnTimerRef.current = setTimeout(() => {
        setTurnState(null)
        turnTimerRef.current = null
      }, TURN_MS)
    },
    [pageIdx]
  )

  useEffect(() => () => clearTimeout(turnTimerRef.current), [])

  // Keyboard navigation: Left/Right arrows turn pages
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight') goToPage(pageIdx + 1)
      if (e.key === 'ArrowLeft') goToPage(pageIdx - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pageIdx, goToPage])

  const snippets = profile.codeSnippets || []
  const activeSnippet = snippets[activeSnippetIdx] || snippets[0]

  const copySnippet = async () => {
    if (!activeSnippet) return
    try {
      await navigator.clipboard.writeText(activeSnippet.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const renderPageContent = (idx) => {
    switch (PAGES[idx].id) {
      case 'front-page':
        return (
          <section className="paper-lead-grid">
            <article className="paper-lead-main">
              <span className="paper-tag">Lead Story · Special Edition</span>
              <h2 className="paper-lead-headline">
                {profile.meta.name} Builds Cross-Platform Systems &amp; Audits Fragile Networks
              </h2>
              <p className="paper-lead-deck">
                {profile.meta.title} operating out of Itahari, shipping mobile marketplaces and
                hardening campus-scale infrastructure.
              </p>
              <div className="paper-byline">
                <span>By Staff Correspondent ({profile.meta.alias})</span>
                <span>Dateline: Itahari, Nepal</span>
                <span>Stack: MongoDB · Express · React · Node</span>
              </div>
              <p className="paper-lead-body paper-dropcap">{profile.about}</p>
              <p className="paper-lead-body" style={{ fontSize: '0.96rem', marginBottom: '1.25rem' }}>
                {profile.aboutSystem}
              </p>
              <div className="paper-actions">
                <button
                  type="button"
                  onClick={() => goToPage(1)}
                  className="press-btn press-btn-primary"
                >
                  Turn to Projects →
                </button>
                <button
                  type="button"
                  onClick={() => goToPage(5)}
                  className="press-btn"
                >
                  Send Encrypted Letter
                </button>
                <a
                  href={profile.meta.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-btn"
                >
                  GitHub Archive
                </a>
              </div>
            </article>

            <aside className="paper-sidebar" aria-label="Desk briefs">
              <div className="paper-brief">
                <span className="paper-tag">Edition Facts</span>
                <table className="paper-fact-table">
                  <tbody>
                    <tr>
                      <th>Alias</th>
                      <td>{profile.meta.alias}</td>
                    </tr>
                    <tr>
                      <th>Location</th>
                      <td>{profile.meta.location}</td>
                    </tr>
                    <tr>
                      <th>Experience</th>
                      <td>{profile.meta.yearsExperience}+ years</td>
                    </tr>
                    <tr>
                      <th>Architecture</th>
                      <td>MERN Stack</td>
                    </tr>
                    <tr>
                      <th>Secret Shell</th>
                      <td>
                        Type <code>sudo su</code>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {(profile.roles || []).map((role) => (
                <div className="paper-brief" key={role.id}>
                  <span className="paper-tag">Desk Brief</span>
                  <h3 className="paper-brief-title">{role.title}</h3>
                  <p>{role.description}</p>
                </div>
              ))}
            </aside>
          </section>
        )

      case 'projects':
        return (
          <section>
            <div className="paper-section-head">
              <h2 className="paper-section-title">Featured Project Dispatches</h2>
              <span className="paper-section-meta">
                Section A · {profile.projects.length} Filed Reports
              </span>
            </div>
            <div className="paper-articles-grid">
              {profile.projects.map((proj) => (
                <article className="paper-article" key={proj.id}>
                  <div>
                    <span className={`paper-status-stamp ${proj.status === 'Live' ? 'live' : ''}`}>
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="paper-article-headline">{proj.title}</h3>
                  <p className="paper-article-deck">{proj.subtitle}</p>
                  <p className="paper-article-body">{proj.description}</p>
                  <div className="paper-article-meta">
                    <div>
                      <strong>Impact:</strong> {proj.impact}
                    </div>
                    <div>
                      <strong>Stack:</strong> {proj.tech.join(', ')}
                    </div>
                    <div>
                      <strong>Node:</strong> <code>{proj.ip}</code> ·{' '}
                      <a
                        className="paper-inline-link"
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source Repository
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )

      case 'skills':
        return (
          <section>
            <div className="paper-section-head">
              <h2 className="paper-section-title">Capability Ledger &amp; Career Chronicle</h2>
              <span className="paper-section-meta">Section B · Verified Index</span>
            </div>
            <div className="paper-two-col paper-two-col-ruled">
              <div>
                {(profile.skillCategories || []).map((group) => (
                  <div className="paper-skill-group" key={group.category}>
                    <h3 className="paper-subhead">{group.label}</h3>
                    {group.skills.map((skill) => (
                      <div className="paper-skill-row" key={skill.name}>
                        <span className="paper-skill-name">{skill.name}</span>
                        <span className="paper-skill-val">{skill.level}%</span>
                        <div className="paper-skill-track">
                          <div className="paper-skill-fill" style={{ width: `${skill.level}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div>
                <h3 className="paper-subhead">Experience Log</h3>
                {profile.experience.map((exp) => (
                  <div className="paper-entry" key={`${exp.company}-${exp.period}`}>
                    <div className="paper-entry-top">
                      <h4 className="paper-entry-title">{exp.role}</h4>
                      <span className="paper-entry-period">{exp.period}</span>
                    </div>
                    <div className="paper-entry-sub">{exp.company}</div>
                    <p>{exp.description}</p>
                  </div>
                ))}

                <h3 className="paper-subhead" style={{ marginTop: '1.75rem' }}>
                  Education Record
                </h3>
                {profile.education.map((edu) => (
                  <div className="paper-entry" key={`${edu.institution}-${edu.year}`}>
                    <div className="paper-entry-top">
                      <h4 className="paper-entry-title">{edu.degree}</h4>
                      <span className="paper-entry-period">{edu.year}</span>
                    </div>
                    <div className="paper-entry-sub">
                      {edu.institution}, {edu.location}
                    </div>
                    <p>Status: {edu.status}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )

      case 'labs':
        return (
          <section>
            <div className="paper-section-head">
              <h2 className="paper-section-title">Security Lab Dispatches</h2>
              <span className="paper-section-meta">Section C · Research &amp; CTF Archive</span>
            </div>
            <div className="paper-labs-grid">
              {(profile.labs || []).map((lab) => (
                <article className="paper-lab-card" key={lab.id}>
                  <span className="paper-tag">
                    {lab.category} · {lab.classification}
                  </span>
                  <h3>{lab.title}</h3>
                  <p>{lab.summary}</p>
                  <div className="paper-lab-outcome">
                    <strong>Outcome:</strong> {lab.outcome}
                    <br />
                    <span style={{ color: 'var(--ink-muted)' }}>
                      Tools: {lab.tools.join(', ')}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )

      case 'code-press':
        return (
          <section>
            <div className="paper-section-head">
              <h2 className="paper-section-title">Code Press Clippings</h2>
              <span className="paper-section-meta">Section D · Selected Excerpts</span>
            </div>
            {activeSnippet && (
              <>
                <div className="paper-code-tabs" role="tablist" aria-label="Code clippings">
                  {snippets.map((snip, idx) => (
                    <button
                      key={snip.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSnippetIdx}
                      className={`paper-code-tab ${idx === activeSnippetIdx ? 'active' : ''}`}
                      onClick={() => {
                        setActiveSnippetIdx(idx)
                        setCopied(false)
                      }}
                    >
                      {snip.title}
                    </button>
                  ))}
                </div>
                <div className="paper-code-box">
                  <div className="paper-code-head">
                    <span>
                      {activeSnippet.title} ({activeSnippet.language}) — {activeSnippet.description}
                    </span>
                    <button
                      type="button"
                      className="press-btn"
                      style={{
                        color: '#f3ede0',
                        borderColor: 'rgba(243,237,224,0.35)',
                        minHeight: 32,
                        padding: '0.25rem 0.7rem',
                      }}
                      onClick={copySnippet}
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre>
                    <code>{activeSnippet.code}</code>
                  </pre>
                </div>
              </>
            )}
          </section>
        )

      case 'contact':
        return (
          <section>
            <div className="paper-section-head">
              <h2 className="paper-section-title">Letters to the Editor &amp; Bulletin</h2>
              <span className="paper-section-meta">Section E · Encrypted Correspondence</span>
            </div>
            <div className="paper-two-col">
              <div>
                <p style={{ margin: '0 0 1.25rem', fontSize: '0.96rem', color: 'var(--ink-soft)' }}>
                  Messages are PGP-encrypted in your browser before being filed through the Express
                  &amp; MongoDB API.
                </p>
                <ContactForm />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <CVEDownload />
                <div className="paper-advisory-box" style={{ padding: '1.25rem 1.5rem' }}>
                  <div className="paper-subhead" style={{ marginBottom: '0.5rem' }}>
                    Direct Wire Channels
                  </div>
                  <table className="paper-fact-table">
                    <tbody>
                      <tr>
                        <th>GitHub</th>
                        <td>
                          <a
                            className="paper-inline-link"
                            href={profile.meta.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {profile.meta.github.replace('https://', '')}
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <th>Instagram</th>
                        <td>
                          <a
                            className="paper-inline-link"
                            href={profile.meta.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            @_____baakaa_
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <th>Email</th>
                        <td>
                          <a className="paper-inline-link" href={`mailto:${profile.meta.email}`}>
                            {profile.meta.email}
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        )

      default:
        return null
    }
  }

  const prevPage = pageIdx > 0 ? PAGES[pageIdx - 1] : null
  const nextPage = pageIdx < PAGES.length - 1 ? PAGES[pageIdx + 1] : null

  return (
    <div className="paper-page">
      <div className="paper-sheet">
        {/* Top utility bar */}
        <div className="paper-utility">
          <div className="paper-utility-group">
            <span>{TODAY_LABEL}</span>
            <span>{profile.meta.location}</span>
          </div>
          <div className="paper-utility-group">
            <span>
              <span className={`paper-status-dot ${apiOnline ? '' : 'offline'}`} />
              {apiOnline ? 'MERN Press Live' : 'Static Edition (API offline)'}
            </span>
            <span>{PAGES[pageIdx].section}</span>
            {typedSoFar && <span className="paper-sudo-echo">&gt; {typedSoFar}_</span>}
          </div>
        </div>

        {/* Masthead */}
        <header className="paper-masthead">
          <div className="paper-masthead-kicker">
            Independent Engineering &amp; Security Dispatch · Est. 2023
          </div>
          <h1
            className="paper-masthead-title"
            style={{ cursor: 'pointer' }}
            onClick={() => goToPage(0)}
          >
            The Baakaa Chronicle
          </h1>
          <p className="paper-masthead-sub">{profile.meta.tagline}</p>
        </header>

        {/* Page navigation strip */}
        <nav className="paper-nav" aria-label="Edition pages">
          {PAGES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={idx === pageIdx ? 'active' : ''}
              aria-current={idx === pageIdx ? 'page' : undefined}
              onClick={() => goToPage(idx)}
            >
              {p.label}
            </button>
          ))}
        </nav>

        {/* 3D Book Page-Turn Stage */}
        <main className="paper-book-stage">
          <div
            key={`under-${pageIdx}`}
            className={`paper-leaf paper-leaf-under ${turnState ? 'turning-in' : ''}`}
          >
            {renderPageContent(pageIdx)}
          </div>

          {turnState && (
            <div
              key={`turn-${turnState.key}`}
              className={`paper-leaf paper-leaf-turn ${turnState.direction}`}
              aria-hidden="true"
            >
              {renderPageContent(turnState.fromIdx)}
            </div>
          )}
        </main>

        {/* Previous / Next Page Turner */}
        <div className="paper-pager" aria-label="Turn pages">
          <button
            type="button"
            className="paper-pager-btn paper-pager-left"
            disabled={!prevPage}
            onClick={() => goToPage(pageIdx - 1)}
          >
            ← {prevPage ? prevPage.label : 'Start'}
          </button>
          <span className="paper-pager-folio">
            Page {pageIdx + 1} of {PAGES.length}
          </span>
          <button
            type="button"
            className="paper-pager-btn paper-pager-right"
            disabled={!nextPage}
            onClick={() => goToPage(pageIdx + 1)}
          >
            {nextPage ? nextPage.label : 'End'} →
          </button>
        </div>

        {/* Colophon */}
        <footer className="paper-colophon">
          <div>
            &copy; 2026 The Baakaa Chronicle · {profile.meta.name} · Built on the MERN stack.
          </div>
          <div className="paper-colophon-links">
            <a href={profile.meta.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.meta.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={`mailto:${profile.meta.email}`}>Email</a>
          </div>
          <div>Hint: arrow keys turn pages · type <code>sudo su</code></div>
        </footer>
      </div>
    </div>
  )
}
