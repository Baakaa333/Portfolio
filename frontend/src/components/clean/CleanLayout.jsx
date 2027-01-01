import { useState, useEffect, useCallback, useRef } from 'react'
import axios from 'axios'
import { PROFILE as LOCAL_PROFILE } from '../../data/profile'
import githubAvatar from '../../assets/github-avatar.png'
import ContactForm from './ContactForm'
import CVEDownload from './CVEDownload'

const TODAY_LABEL = new Date()
  .toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
  .toUpperCase()

const PAGES = [
  { id: 'front-page', label: 'Front Page', banner: 'Breaking Systems', section: '' },
  { id: 'projects', label: 'Projects', banner: 'Project Dispatches', section: 'Section A' },
  { id: 'skills', label: 'Skills & Career', banner: 'Skills & Career', section: 'Section B' },
  { id: 'labs', label: 'Security Labs', banner: 'Security Labs', section: 'Section C' },
  { id: 'code-press', label: 'Code Press', banner: 'Code Press', section: 'Section D' },
  { id: 'contact', label: 'Contact & CV', banner: 'Letters & Advisory', section: 'Section E' },
]

const SINGLE_TURN_MS = 680

const DOSSIERS = {
  proj_001: {
    archTitle: 'Multi-Vendor Auth & Order Flow',
    nodes: ['Vendor / Buyer App', 'API Auth & RBAC', 'Order Pipeline', 'Hardened MySQL'],
    fixes: [
      { before: 'Shared vendor session tokens', after: 'Scoped JWT + role-based route guards' },
      { before: 'Unvalidated menu payload uploads', after: 'Strict schema checks before DB write' },
      { before: 'Heavy assets stalling 3G connections', after: 'Compact cached payloads for low bandwidth' },
    ],
    previewLabel: 'Khaja Ghar · Marketplace Preview (hover for color)',
    previewNote: 'Mobile-first vendor onboarding, live order queue, and digital menu catalog optimized for Nepali bandwidth conditions.',
  },
  proj_002: {
    archTitle: 'Campus VLAN & Hardening Topology',
    nodes: ['1,100+ Nodes', 'VLAN 10 / 20 / 30', 'Firewall + QoS', 'SIEM Collector'],
    fixes: [
      { before: 'Flat LAN exposing staff & student traffic', after: 'Segmented VLANs with strict ACL rules' },
      { before: 'Unthrottled peer-to-peer congestion', after: 'QoS bandwidth shaping per subnet' },
      { before: 'Exposed SNMP & open admin ports', after: 'Hardened services + centralized log alerts' },
    ],
    previewLabel: 'Campus Net Plan · Topology Preview (hover for color)',
    previewNote: 'Designed wireless coverage, firewall ruleset audits, and tiered CVSS remediation roadmap across 1,100+ active endpoints.',
  },
  proj_003: {
    archTitle: 'Dual-Interface MERN & Security Flow',
    nodes: ['React + PGP Client', 'Express + Honeypot', 'MongoDB / Fallback', 'CVE Advisory Engine'],
    fixes: [
      { before: 'Plaintext contact messages on server', after: 'Browser-side OpenPGP armor before POST' },
      { before: 'Unchecked scanner hits (/admin, /.env)', after: '403 honeypot guard logging intruder info' },
      { before: 'Static Python-only deployment', after: 'Unified MERN stack with in-memory fallback' },
    ],
    previewLabel: 'The Baakaa · Live Portfolio Preview (hover for color)',
    previewNote: 'Broadsheet newspaper front page paired with a hidden keyboard-unlocked (sudo su) neofetch terminal over Node.js & Express.',
  },
  proj_004: {
    archTitle: 'Table Reservation & Discovery Flow',
    nodes: ['Diner Web UI', 'Reservation API', 'Menu & Slots DB', 'Staff Queue View'],
    fixes: [
      { before: 'Phone-only manual table booking', after: 'Structured online slot booking flow' },
      { before: 'Outdated static PDF venue menus', after: 'Responsive digital menu browsing' },
      { before: 'Double-booked peak-hour tables', after: 'Validated slot availability checks' },
    ],
    previewLabel: 'MeroTable · Restaurant Preview (hover for color)',
    previewNote: 'Local restaurant discovery and instant table reservation workflow built for mobile and desktop diners.',
  },
  proj_005: {
    archTitle: 'Offline-Ready Billing & PDF Pipeline',
    nodes: ['Flutter App / Web', 'Invoice Calculator', 'Client Ledger', 'PDF Export Engine'],
    fixes: [
      { before: 'Manual spreadsheet totals & tax math', after: 'Automated itemized invoice calculation' },
      { before: 'Inconsistent Word/handwritten bills', after: 'Clean standardized PDF receipt output' },
      { before: 'Lost billing records on device switch', after: 'Structured client & invoice archive' },
    ],
    previewLabel: 'Invoice Maker · Billing Preview (hover for color)',
    previewNote: 'Cross-platform invoicing toolkit with companion web landing for fast billing and PDF sharing.',
  },
  proj_006: {
    archTitle: 'Garment Manufacturing ERP Flow',
    nodes: ['Raw Fabric Intake', 'Cutting & Stitching', 'QC Inspection', 'Dispatch Ledger'],
    fixes: [
      { before: 'Paper ledgers causing stock mismatches', after: 'Centralized ERP inventory tracking' },
      { before: 'Zero visibility on batch progress', after: 'Stage-by-stage order workflow tracking' },
      { before: 'Delayed dispatch reconciliations', after: 'Automated order & stock status rollups' },
    ],
    previewLabel: 'Garment Flow ERP · Operations Preview (hover for color)',
    previewNote: 'End-to-end production, batch tracking, and stock control tailored for garment manufacturing teams.',
  },
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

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
  const [openProject, setOpenProject] = useState(null)

  const [pageIdx, setPageIdx] = useState(getInitialPageIndex)
  const [turnState, setTurnState] = useState(null) // { fromIdx, direction, key }
  const turnTimerRef = useRef(null)
  const turnKeyRef = useRef(0)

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
    (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= PAGES.length || targetIdx === pageIdx) return
      if (turnTimerRef.current) clearTimeout(turnTimerRef.current)

      const direction = targetIdx > pageIdx ? 'forward' : 'backward'
      turnKeyRef.current += 1
      setTurnState({ fromIdx: pageIdx, direction, key: turnKeyRef.current })
      setPageIdx(targetIdx)
      window.history.replaceState(null, '', `#${PAGES[targetIdx].id}`)
      window.scrollTo({ top: 0, behavior: 'smooth' })

      turnTimerRef.current = setTimeout(() => {
        setTurnState(null)
        turnTimerRef.current = null
      }, SINGLE_TURN_MS)
    },
    [pageIdx]
  )

  useEffect(() => () => clearTimeout(turnTimerRef.current), [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && openProject) {
        setOpenProject(null)
        return
      }
      if (openProject) return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight') goToPage(pageIdx + 1)
      if (e.key === 'ArrowLeft') goToPage(pageIdx - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pageIdx, goToPage, openProject])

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
          <>
          <section className="paper-front-grid">
            <div className="paper-front-left">
              <h2 className="paper-story-title">
                {profile.meta.name}: MERN Stack Engineering &amp; Network Defense
              </h2>
              <p className="paper-lead-body paper-dropcap">{profile.about}</p>
              <div className="paper-quote-box">
                &ldquo;{profile.meta.tagline}&rdquo;
              </div>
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
                  Contact &amp; CV
                </button>
                <a
                  href={profile.meta.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-btn"
                >
                  GitHub
                </a>
                <span className="paper-sudo-hint" aria-label="Type sudo su on your keyboard to open the terminal">
                  <span>Type</span>
                  <kbd className="paper-sudo-kbd">
                    {'sudo su'.split('').map((ch, i) => (
                      <span
                        key={i}
                        className={i < typedSoFar.length ? 'matched' : ''}
                      >
                        {ch === ' ' ? '\u00a0' : ch}
                      </span>
                    ))}
                  </kbd>
                  <span>for terminal</span>
                </span>
              </div>
            </div>

            <div className="paper-front-right">
              <div className="wanted-poster-wrap">
                <figure className="wanted-poster" style={{ margin: 0 }}>
                  <div className="wanted-heading">WANTED</div>

                  <div className="wanted-photo-box">
                    <span className="wanted-ink-stamp" aria-hidden="true">VERIFIED</span>
                    <img
                      src={githubAvatar}
                      alt={`${profile.meta.name} (${profile.meta.alias})`}
                    />
                  </div>

                  <div className="wanted-lower">
                    <svg className="wanted-scroll left" viewBox="0 0 24 140" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M18 14 C18 4, 8 4, 8 14 C8 28, 16 36, 16 56 C16 78, 6 88, 6 108 C6 122, 16 132, 14 137 C10 139, 4 135, 6 129" />
                      <path d="M15 26 C8 26, 7 34, 13 36" />
                      <path d="M12 104 C18 104, 19 113, 13 116" />
                    </svg>
                    <svg className="wanted-scroll right" viewBox="0 0 24 140" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M18 14 C18 4, 8 4, 8 14 C8 28, 16 36, 16 56 C16 78, 6 88, 6 108 C6 122, 16 132, 14 137 C10 139, 4 135, 6 129" />
                      <path d="M15 26 C8 26, 7 34, 13 36" />
                      <path d="M12 104 C18 104, 19 113, 13 116" />
                    </svg>

                    <div className="wanted-sub">
                      <span>ONLINE</span>
                      <span>OR</span>
                      <span>OFFLINE</span>
                    </div>
                    <h3 className="wanted-name">{profile.meta.alias}</h3>
                    <div className="wanted-bounty">
                      <span className="wanted-bounty-default">
                        <span className="wanted-btc" aria-hidden="true">₿</span> 0.1337
                      </span>
                      <span className="wanted-bounty-alt">CVE-2026-1337</span>
                    </div>
                  </div>

                  <div className="wanted-footer">
                    <div className="wanted-fineprint">
                      This developer is wanted for shipping cross-platform systems and hardening fragile networks.
                    </div>
                    <div className="wanted-stamp">MERN</div>
                  </div>
                </figure>
              </div>
              <div className="paper-front-facts" style={{ width: '100%' }}>
                {(profile.roles || []).map((role, rIdx) => (
                  <div
                    className={`paper-brief-mini ${rIdx === 1 ? 'red' : ''}`}
                    key={role.id}
                  >
                    <h3>{role.title}</h3>
                    <p>{role.tagline}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="paper-classifieds-band" aria-label="Classifieds and deprecated log">
            <div>
              <div className="paper-subhead">Classifieds · Notices</div>
              <div className="paper-classifieds-grid">
                <div className="paper-ad-box">
                  <strong>For Hire · Full-Stack</strong>
                  MERN Stack Developer available for web apps, REST APIs, and clean UI work. Will delete your stray <code>console.log</code>s.
                </div>
                <div className="paper-ad-box">
                  <strong>Security Notice</strong>
                  Authorized network auditing, Wi-Fi assessments, and API hardening reports delivered on schedule.
                </div>
              </div>
            </div>
            <div className="paper-obituary">
              <div className="paper-subhead" style={{ marginBottom: '0.2rem' }}>Deprecated · In Memoriam</div>
              <ul className="paper-obituary-list">
                <li><span>RIP</span>Plaintext passwords in contact forms</li>
                <li><span>RIP</span>Hotfixing directly on production at 2 AM</li>
                <li><span>RIP</span>&ldquo;Temporary&rdquo; <code>console.log(&apos;here&apos;)</code></li>
                <li><span>RIP</span>Bloated WordPress theme plugins</li>
              </ul>
            </div>
          </section>
          </>
        )

      case 'projects':
        return (
          <section className="inv-page">
            <div className="inv-mast">
              <h2 className="inv-mast-title">
                Special Investigation: Featured Project Dispatches
              </h2>
              <p className="inv-mast-deck">
                A Comprehensive Audit of Full-Stack Architecture, Hardened Infrastructure, and Open-Source Builds
              </p>
            </div>

            <div className="inv-list">
              {profile.projects.map((proj, i) => {
                const dossier = DOSSIERS[proj.id] || DOSSIERS.proj_003
                const roman = ROMAN[i] || String(i + 1)
                const shortRepo = proj.github.replace('https://', '')
                return (
                  <article className="inv-story" key={proj.id}>
                    <h3
                      className="inv-headline"
                      onClick={() => setOpenProject(proj)}
                    >
                      {roman}. {proj.title}: {proj.headline || proj.subtitle}
                    </h3>
                    <p className="inv-deck">{proj.subtitle}</p>

                    <div className="inv-body-grid">
                      {/* Left figure frame */}
                      <figure
                        className="inv-figure"
                        onClick={() => setOpenProject(proj)}
                        title="Open full project evidence board"
                      >
                        <div className="inv-figure-art">
                          <div className="inv-fig-top">
                            <span>NODE {proj.ip}</span>
                            <span>{proj.status}</span>
                          </div>
                          <div className="inv-fig-flow">
                            {dossier.nodes.map((node, ni) => (
                              <span className="inv-fig-node" key={node}>
                                {ni + 1}. {node}
                              </span>
                            ))}
                          </div>
                        </div>
                        <figcaption className="inv-fig-caption">
                          Fig {i + 1}. {dossier.archTitle} — click to inspect full dossier.
                        </figcaption>
                      </figure>

                      {/* Right byline, multi-column copy & spec matrix */}
                      <div className="inv-right">
                        <div className="inv-byline">
                          Reported by {profile.meta.name} — {proj.roleLabel || 'Engineer'}
                        </div>
                        <p className="inv-prose">
                          <strong>ITAHARI —</strong> {proj.description}
                        </p>

                        <div className="inv-matrix">
                          <div className="inv-matrix-head">
                            Technical Dispatch &amp; Specifications
                          </div>
                          <ul className="inv-matrix-list">
                            <li>
                              <strong>Architecture:</strong> {proj.tech.join(', ')}
                            </li>
                            <li>
                              <strong>Impact:</strong> {proj.impact}
                            </li>
                            <li>
                              <strong>Status:</strong> {proj.status} · <strong>Node:</strong> <code>{proj.ip}</code>
                            </li>
                            <li>
                              <strong>Source:</strong>{' '}
                              <a
                                className="paper-inline-link"
                                href={proj.github}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {shortRepo}
                              </a>
                            </li>
                          </ul>
                        </div>

                        <div className="inv-actions">
                          <button
                            type="button"
                            className="paper-report-btn"
                            onClick={() => setOpenProject(proj)}
                          >
                            Read Full Report →
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )

      case 'skills':
        return (
          <section>
            <div className="paper-section-head">
              <h2 className="paper-section-title">Capability Ledger &amp; Career Chronicle</h2>
              <span className="paper-section-meta">Verified Index</span>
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

                <h3 className="paper-subhead" style={{ marginTop: '1.6rem' }}>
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
              <span className="paper-section-meta">Research &amp; CTF Archive</span>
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
              <span className="paper-section-meta">Selected Excerpts</span>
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
                        color: '#f2e8d4',
                        borderColor: 'rgba(242,232,212,0.38)',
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
              <span className="paper-section-meta">Encrypted Correspondence</span>
            </div>
            <div className="paper-two-col">
              <div>
                <p style={{ margin: '0 0 1.2rem', fontSize: '0.96rem', color: 'var(--ink-soft)' }}>
                  Messages are PGP-encrypted in your browser before being filed through the Express
                  &amp; MongoDB API.
                </p>
                <ContactForm />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <CVEDownload />
                <div className="paper-advisory-box" style={{ padding: '1.15rem 1.35rem' }}>
                  <div className="paper-subhead" style={{ marginBottom: '0.45rem' }}>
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

  const renderSheet = (idx, extraClass = '', isGhost = false) => {
    const prev = idx > 0 ? PAGES[idx - 1] : null
    const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null

    return (
      <div
        key={isGhost ? `turn-${turnState?.key}` : `under-${idx}`}
        className={`paper-sheet ${extraClass}`}
        aria-hidden={isGhost || undefined}
      >
        {/* Subtle live status bar + weather/telemetry widget */}
        <div className="paper-utility">
          <div className="paper-utility-group">
            <span>{profile.meta.location}</span>
            <span className="paper-weather-box">
              <span>☕ Coffee Level:</span>
              <span className="paper-weather-alert">Critical</span>
            </span>
          </div>
          <div className="paper-utility-group">
            <span>
              <span className={`paper-status-dot ${apiOnline ? '' : 'offline'}`} />
              {apiOnline ? 'MERN Press Live · 200 OK' : 'Static Edition'}
            </span>
            {!isGhost && typedSoFar && <span className="paper-sudo-echo">&gt; {typedSoFar}_</span>}
          </div>
        </div>

        <hr className="paper-double-rule" />

        {/* Condensed bold masthead */}
        <header className="paper-masthead">
          <h1 className="paper-masthead-title" onClick={() => !isGhost && goToPage(0)}>
            THE <span>BAAKAA</span>
          </h1>
        </header>

        <hr className="paper-double-rule" />

        {/* Classic starburst dateline */}
        <div className="paper-dateline">
          {PAGES[idx].section && (
            <>
              <span>{PAGES[idx].section}</span>
              <span className="paper-star" aria-hidden="true">✳</span>
            </>
          )}
          <span>EDITION: LOCALHOST</span>
          <span className="paper-star" aria-hidden="true">✳</span>
          <span>STATUS: {apiOnline ? '200 OK' : 'OFFLINE'}</span>
          <span className="paper-star" aria-hidden="true">✳</span>
          <span>{TODAY_LABEL}</span>
        </div>

        <hr className="paper-double-rule" />

        {/* Wide serif section banner */}
        <div className="paper-banner">
          <h2 className="paper-banner-text">{PAGES[idx].banner}</h2>
        </div>

        <hr className="paper-double-rule" />

        {/* Page navigation strip */}
        <nav className="paper-nav" aria-label={isGhost ? undefined : 'Edition pages'}>
          {PAGES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              tabIndex={isGhost ? -1 : undefined}
              className={i === idx ? 'active' : ''}
              aria-current={!isGhost && i === idx ? 'page' : undefined}
              onClick={() => !isGhost && goToPage(i)}
            >
              {p.label}
            </button>
          ))}
        </nav>

        {/* Page body */}
        <main className="paper-leaf-body">{renderPageContent(idx)}</main>

        <hr className="paper-double-rule" />

        {/* Previous / Next Page Turner */}
        <div className="paper-pager" aria-label={isGhost ? undefined : 'Turn pages'}>
          <button
            type="button"
            tabIndex={isGhost ? -1 : undefined}
            className="paper-pager-btn paper-pager-left"
            disabled={!prev}
            onClick={() => !isGhost && goToPage(idx - 1)}
          >
            ← {prev ? prev.label : 'Start'}
          </button>
          <span className="paper-pager-folio">
            Page {idx + 1} of {PAGES.length}
          </span>
          <button
            type="button"
            tabIndex={isGhost ? -1 : undefined}
            className="paper-pager-btn paper-pager-right"
            disabled={!next}
            onClick={() => !isGhost && goToPage(idx + 1)}
          >
            {next ? next.label : 'End'} →
          </button>
        </div>

        <hr className="paper-double-rule" />

        {/* Colophon */}
        <footer className="paper-colophon">
          <div>
            &copy; 2026 The Baakaa · {profile.meta.name} · MERN Edition.
          </div>
          <div className="paper-colophon-links">
            <a href={profile.meta.github} target="_blank" rel="noopener noreferrer" tabIndex={isGhost ? -1 : undefined}>
              GitHub
            </a>
            <a href={profile.meta.instagram} target="_blank" rel="noopener noreferrer" tabIndex={isGhost ? -1 : undefined}>
              Instagram
            </a>
            <a href={`mailto:${profile.meta.email}`} tabIndex={isGhost ? -1 : undefined}>
              Email
            </a>
          </div>
          <div>Arrow keys turn pages · type <code>sudo su</code></div>
        </footer>
      </div>
    )
  }

  const isTurningBack = turnState?.direction === 'backward'

  return (
    <div className="paper-page">
      <div className="paper-book-stage">
        {isTurningBack ? (
          <>
            {renderSheet(turnState.fromIdx, 'paper-sheet-under', false)}
            {renderSheet(pageIdx, 'paper-sheet-turn backward', true)}
          </>
        ) : (
          <>
            {renderSheet(
              pageIdx,
              `paper-sheet-under ${turnState ? 'turning-in' : ''}`,
              false
            )}
            {turnState && renderSheet(
              turnState.fromIdx,
              'paper-sheet-turn forward',
              true
            )}
          </>
        )}
      </div>

      {openProject && (() => {
        const dossier = DOSSIERS[openProject.id] || DOSSIERS.proj_003
        const caseNum = String(profile.projects.findIndex((p) => p.id === openProject.id) + 1).padStart(2, '0')
        return (
          <div
            className="dossier-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${openProject.title} project report`}
            onClick={() => setOpenProject(null)}
          >
            <div className="dossier-board" onClick={(e) => e.stopPropagation()}>
              {/* Red yarn strings connecting evidence cards */}
              <svg className="dossier-strings" viewBox="0 0 960 640" preserveAspectRatio="none" aria-hidden="true">
                <line x1="255" y1="88" x2="710" y2="96" stroke="#a6241a" strokeWidth="2.2" opacity="0.88" />
                <line x1="710" y1="96" x2="710" y2="295" stroke="#a6241a" strokeWidth="2" opacity="0.82" />
                <line x1="255" y1="310" x2="710" y2="295" stroke="#a6241a" strokeWidth="2" opacity="0.8" />
                <line x1="255" y1="310" x2="705" y2="490" stroke="#a6241a" strokeWidth="2" opacity="0.78" />
              </svg>

              <div className="dossier-board-top">
                <span className="dossier-board-tag">
                  Evidence Board · Node {openProject.ip} · {openProject.status}
                </span>
                <button type="button" className="dossier-close" onClick={() => setOpenProject(null)}>
                  Close Project ×
                </button>
              </div>

              <div className="dossier-grid">
                {/* Left: Stacked paperclipped crime file */}
                <article className="case-file">
                  <span className="case-clip" aria-hidden="true" />
                  <span className="case-stamp">{openProject.status === 'Live' ? 'VERIFIED' : openProject.status}</span>

                  <div className="case-code">PROJECT {caseNum}</div>
                  <h2 className="case-title">{openProject.title}</h2>
                  <div className="case-sub">{openProject.subtitle}</div>
                  <p className="case-desc">{openProject.description}</p>

                  <div className="paper-subhead" style={{ marginBottom: '0.4rem' }}>
                    Challenge &amp; Fix (Before → After)
                  </div>
                  <ul className="dossier-fixes">
                    {dossier.fixes.map((f) => (
                      <li className="dossier-fix-item" key={f.before}>
                        <span className="dossier-fix-before">− {f.before}</span>
                        <span className="dossier-fix-after">+ {f.after}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="paper-actions" style={{ marginTop: '1.15rem' }}>
                    <a
                      href={openProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-btn press-btn-primary"
                    >
                      Source Repository →
                    </a>
                    <button type="button" className="press-btn" onClick={() => setOpenProject(null)}>
                      Back to Projects
                    </button>
                  </div>
                </article>

                {/* Right: Pinned newspaper clipping, sticky note & Polaroid */}
                <div className="evidence-stack">
                  <div className="evidence-card evidence-clipping">
                    <span className="evidence-pin" aria-hidden="true" />
                    <div className="paper-subhead" style={{ marginBottom: '0.5rem' }}>
                      {dossier.archTitle}
                    </div>
                    <div className="dossier-diagram">
                      <div className="dossier-diagram-grid">
                        {dossier.nodes.map((label, i) => (
                          <div className="dossier-node" key={label}>
                            <span className="dossier-node-num">{i + 1}.</span>
                            {label}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="evidence-card evidence-sticky">
                    <span className="evidence-pin" aria-hidden="true" />
                    <div style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.3rem', color: '#7a2518' }}>
                      Field Notes · Stack
                    </div>
                    <div><strong>Impact:</strong> {openProject.impact}</div>
                    <div><strong>Tech:</strong> {openProject.tech.join(' · ')}</div>
                    <div><strong>Node IP:</strong> {openProject.ip}</div>
                  </div>

                  <div className="evidence-card evidence-polaroid">
                    <span className="evidence-pin" aria-hidden="true" />
                    <div className="dossier-preview">
                      <div className="dossier-preview-bar">
                        <span>{dossier.previewLabel}</span>
                      </div>
                      <div style={{ fontSize: '0.86rem', lineHeight: 1.5 }}>{dossier.previewNote}</div>
                    </div>
                    <div style={{ marginTop: '0.45rem', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: '#5b4b38' }}>
                      EXHIBIT {caseNum} · HOVER PHOTO FOR COLOR
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
