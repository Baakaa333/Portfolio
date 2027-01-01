import { useState, useRef, useEffect } from 'react'
import { PROFILE } from '../../data/profile'

const ASCII_BANNER = String.raw` ____    ___    ___    _  __   ___    ___
| __ )  / _ \  / _ \  | |/ /  / _ \  / _ \
|  _ \ | |_| || |_| | | ' /  | |_| || |_| |
| |_) ||  _  ||  _  | | . \  |  _  ||  _  |
|____/ |_| |_||_| |_| |_|\_\ |_| |_||_| |_|`

const ASCII_LOGO_TOP = [
  '        .         ',
  '       / \\        ',
  '      /   \\       ',
  '     .#####.      ',
  '    :#######:     ',
  '   .#########.    ',
  '  / ###########:  ',
  ' /  ###########:  ',
]

const ASCII_LOGO_BOT = [
  '.###: +++++/oo :.###.',
  ':######/ # ### .######:',
  ' "#####`       `#####"',
]

const DEFENSE_BARS = [
  { label: 'Full-Stack Dev', pct: 100 },
  { label: 'Network Sec', pct: 90 },
  { label: 'Penetration', pct: 80 },
]

const THEMES = {
  green: { accent: '#47c97e', accentSoft: '#5ee696', logoBot: '#e2a03f', label: 'Emerald Green' },
  amber: { accent: '#e2a03f', accentSoft: '#f0b95e', logoBot: '#47c97e', label: 'Retro Amber' },
  white: { accent: '#e6edf2', accentSoft: '#ffffff', logoBot: '#9fb0ba', label: 'Classic White' },
}
const THEME_ORDER = ['green', 'amber', 'white']

const QUICK_CMDS = ['whoami', 'projects', 'skills', 'labs', 'contact', 'resume', 'theme', 'clear']
const AUTOCOMPLETE = [
  'help', 'whoami', 'ls', 'ls -la projects/', 'projects',
  'cat skills.txt', 'skills', 'labs', './security-labs.sh',
  'contact', 'resume', 'sudo', 'theme', 'theme green', 'theme amber', 'theme white',
  'clear', 'exit',
]

function barText(pct) {
  const filled = Math.round(pct / 10)
  return '█'.repeat(filled) + '░'.repeat(10 - filled)
}

function buildInitialHistory() {
  const projectLines = PROFILE.projects.map(
    (p) => `drwxr-xr-x  ${p.title.toLowerCase().replace(/\s+/g, '-')}/`.padEnd(30) + `[${p.tech.slice(0, 2).join(' / ')}]`
  )
  return [
    {
      id: 'init-1',
      cmd: 'whoami',
      lines: [
        `${PROFILE.meta.name} — alias '${PROFILE.meta.alias}'. MERN stack developer and ethical hacker.`,
        'Currently pursuing BIT at Itahari International College. Builder by day, breaker by permission.',
      ],
    },
    {
      id: 'init-2',
      cmd: 'ls -la projects/',
      lines: projectLines,
    },
    {
      id: 'init-3',
      cmd: 'cat skills.txt',
      lines: [
        'Languages: JavaScript, TypeScript, Python, Dart / Flutter, C, Java',
        'Stack:     MongoDB, Express.js, React, Node.js, MySQL',
        'Security:  Network Pentesting, Wi-Fi Auditing, Wireshark, Bettercap, Metasploit, SIEM',
      ],
    },
    {
      id: 'init-4',
      cmd: './security-labs.sh',
      lines: [
        { text: '[✓] Environment: Secured', ok: true },
        { text: '[✓] Status: 200 OK — Active Defense Ready', ok: true },
      ],
    },
  ]
}

export default function HackerLayout({ onExit }) {
  const [history, setHistory] = useState(buildInitialHistory)
  const [input, setInput] = useState('')
  const [theme, setTheme] = useState('green')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histCursor, setHistCursor] = useState(-1)
  const inputRef = useRef(null)
  const endRef = useRef(null)
  const idRef = useRef(0)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const runCommand = async (raw) => {
    const cmd = raw.trim()
    const lower = cmd.toLowerCase()
    if (!cmd) return

    setCmdHistory((prev) => [cmd, ...prev.filter((c) => c !== cmd)].slice(0, 40))
    setHistCursor(-1)

    if (lower === 'clear') {
      setHistory([])
      return
    }
    if (lower === 'exit' || lower === 'quit') {
      onExit?.()
      return
    }

    let lines = []
    if (lower === 'help') {
      lines = [
        'Available commands:',
        '  whoami            — profile summary',
        '  projects / ls     — list portfolio projects',
        '  skills            — show technical stack',
        '  labs              — list security lab writeups',
        '  contact           — email & social channels',
        '  resume            — download CVE-2026-CORE.md',
        '  theme [name]      — switch theme (green | amber | white)',
        '  sudo              — try your luck',
        '  clear             — clear terminal history',
        '  exit              — return to newspaper edition',
      ]
    } else if (lower === 'sudo' || lower.startsWith('sudo ')) {
      lines = [
        { text: 'Nice try. This incident will be reported.', err: true },
        { text: '[log] Recorded in /var/log/auth.log — nice hustle though.', ok: false },
      ]
    } else if (lower === 'theme' || lower.startsWith('theme ')) {
      const arg = lower.split(/\s+/)[1]
      const next = arg && THEMES[arg]
        ? arg
        : THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % THEME_ORDER.length]
      if (arg && !THEMES[arg]) {
        lines = [{ text: `Unknown theme '${arg}'. Use: green | amber | white`, err: true }]
      } else {
        setTheme(next)
        lines = [{ text: `[✓] Theme switched to ${THEMES[next].label} (${next})`, ok: true }]
      }
    } else if (lower === 'whoami') {
      lines = [
        `${PROFILE.meta.name} (${PROFILE.meta.alias}) — ${PROFILE.meta.title}`,
        PROFILE.about,
      ]
    } else if (lower === 'ls' || lower === 'ls -la' || lower === 'ls -la projects/' || lower === 'projects') {
      lines = PROFILE.projects.map(
        (p) => `drwxr-xr-x  ${p.title.padEnd(24)} [${p.status}]  ${p.tech.join(', ')}`
      )
    } else if (lower === 'skills' || lower === 'cat skills.txt') {
      lines = (PROFILE.skillCategories || []).map(
        (g) => `${g.label.padEnd(22)} ${g.skills.map((s) => `${s.name} (${s.level}%)`).join(', ')}`
      )
    } else if (lower === 'labs' || lower === './security-labs.sh') {
      lines = (PROFILE.labs || []).map(
        (l) => ({ text: `[${l.classification}] ${l.title} — ${l.outcome}`, ok: true })
      )
    } else if (lower === 'contact') {
      lines = [
        `Email:     ${PROFILE.meta.email}`,
        `GitHub:    ${PROFILE.meta.github}`,
        `Instagram: ${PROFILE.meta.instagram}`,
        `Location:  ${PROFILE.meta.location}`,
      ]
    } else if (lower === 'resume') {
      try {
        const res = await fetch('/api/resume')
        if (!res.ok) throw new Error('offline')
        const blob = await res.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'CVE-2026-CORE-baakaa.md'
        a.click()
        URL.revokeObjectURL(url)
        lines = [{ text: '[✓] Downloaded CVE-2026-CORE-baakaa.md', ok: true }]
      } catch {
        lines = [{ text: '[!] Express API offline (:5000).', err: true }]
      }
    } else {
      lines = [{ text: `command not found: ${cmd}. Type 'help' for available commands.`, err: true }]
    }

    idRef.current += 1
    setHistory((prev) => [...prev, { id: `cmd-${idRef.current}`, cmd, lines }])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const q = input.trim().toLowerCase()
      if (!q) return
      const matches = AUTOCOMPLETE.filter((c) => c.startsWith(q))
      if (matches.length === 1) {
        setInput(matches[0])
      } else if (matches.length > 1) {
        // Complete longest common prefix
        let prefix = matches[0]
        for (const m of matches) {
          while (!m.startsWith(prefix)) prefix = prefix.slice(0, -1)
        }
        setInput(prefix || input)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!cmdHistory.length) return
      const next = Math.min(histCursor + 1, cmdHistory.length - 1)
      setHistCursor(next)
      setInput(cmdHistory[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histCursor <= 0) {
        setHistCursor(-1)
        setInput('')
      } else {
        const next = histCursor - 1
        setHistCursor(next)
        setInput(cmdHistory[next])
      }
    }
  }

  const t = THEMES[theme]

  return (
    <div
      className="bt-backdrop"
      style={{
        '--bt-accent': t.accent,
        '--bt-accent-soft': t.accentSoft,
        '--bt-logo-bot': t.logoBot,
      }}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="bt-window">
        {/* macOS-style titlebar */}
        <header className="bt-titlebar">
          <div className="bt-dots">
            <button type="button" className="bt-dot red" title="Exit to newspaper" onClick={onExit} aria-label="Exit terminal" />
            <span className="bt-dot amber" />
            <span className="bt-dot green" />
          </div>
          <div className="bt-title">baakaa@portfolio:~</div>
          <button type="button" className="bt-exit" onClick={onExit}>[exit]</button>
        </header>

        {/* Static top prompt + clickable quick-command bar */}
        <div className="bt-top-bar">
          <div className="bt-top-prompt">
            <span className="bt-accent">baakaa@localhost</span>
            <span className="bt-muted">:</span>
            <span className="bt-blue">~/portfolio</span>
            <span className="bt-muted"> [main] $</span>
          </div>
          <div className="bt-quick-bar" aria-label="Quick commands">
            {QUICK_CMDS.map((q) => (
              <button
                key={q}
                type="button"
                className="bt-quick-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  runCommand(q)
                  inputRef.current?.focus()
                }}
              >
                [{q}]
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-column grid */}
        <div className="bt-grid">
          {/* Left accented shell pane */}
          <section className="bt-left-pane">
            <pre className="bt-ascii-banner" aria-label="BAAKAA">{ASCII_BANNER}</pre>

            <div className="bt-history">
              {history.map((entry) => (
                <div key={entry.id} className="bt-block">
                  <div className="bt-cmd-line">
                    <span className="bt-accent">baakaa@portfolio:~$</span>{' '}
                    <span className="bt-cmd-text">{entry.cmd}</span>
                  </div>
                  {entry.lines.map((ln, idx) => {
                    const isObj = typeof ln === 'object'
                    const text = isObj ? ln.text : ln
                    const cls = isObj && ln.ok ? 'bt-out ok' : isObj && ln.err ? 'bt-out err' : 'bt-out'
                    return (
                      <div key={idx} className={cls}>{text}</div>
                    )
                  })}
                </div>
              ))}
              <form className="bt-live-prompt" onSubmit={handleSubmit}>
                <span className="bt-accent">baakaa@portfolio:~$</span>
                <input
                  ref={inputRef}
                  className="bt-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type 'help' (Tab completes, ↑/↓ history)..."
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
              <div ref={endRef} />
            </div>
          </section>

          {/* Right neofetch pane */}
          <aside className="bt-right-pane">
            <div className="bt-logo">
              <pre className="bt-logo-top">{ASCII_LOGO_TOP.join('\n')}</pre>
              <pre className="bt-logo-bot">{ASCII_LOGO_BOT.join('\n')}</pre>
            </div>

            <div className="bt-neofetch">
              <div className="bt-accent bt-nf-head">baakaa@itahari</div>
              <div className="bt-muted">--------------</div>
              <dl className="bt-kv">
                <dt>OS:</dt><dd>Linux (Arch / Fedora) x86_64</dd>
                <dt>Role:</dt><dd>MERN Stack Dev &amp; Ethical Hacker</dd>
                <dt>Location:</dt><dd>Itahari, NP</dd>
                <dt>College:</dt><dd>Itahari International College</dd>
                <dt>Status:</dt><dd>200 OK — Online</dd>
                <dt>Labs:</dt><dd>Pentesting &amp; Network Auditing</dd>
                <dt>GitHub:</dt><dd>github.com/Baakaa333</dd>
                <dt>Contact:</dt><dd>{PROFILE.meta.email}</dd>
              </dl>
            </div>

            <div className="bt-metrics">
              <div className="bt-muted bt-metrics-title">--- TARGET DEFENSE OVERVIEW ---</div>
              {DEFENSE_BARS.map((b) => (
                <div key={b.label} className="bt-bar-row">
                  <span className="bt-bar-gfx">[{barText(b.pct)}]</span>
                  <span className="bt-bar-label">{b.label}</span>
                  <span className="bt-bar-pct">{b.pct}%</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* Bottom status bar */}
        <footer className="bt-statusbar">
          <span>STATUS: <strong className="bt-accent">[ONLINE]</strong></span>
          <span>THEME: {theme.toUpperCase()}</span>
          <span>IP: 127.0.0.1</span>
          <span>PORT: 443</span>
          <span>MERN + OFFENSIVE SECURITY</span>
          <span>UTF-8</span>
        </footer>
      </div>

      <style>{`
        .bt-backdrop {
          min-height: 100vh;
          width: 100%;
          background: #0b1013;
          color: #d8e1e6;
          font-family: 'IBM Plex Mono', 'JetBrains Mono', ui-monospace, Consolas, monospace;
          padding: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
        }
        .bt-window {
          width: 100%;
          max-width: 1180px;
          background: #13181c;
          border: 1px solid #2b343b;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
          display: flex;
          flex-direction: column;
        }
        .bt-titlebar {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0.65rem 1rem;
          background: #192026;
          border-bottom: 1px solid #263038;
        }
        .bt-dots { display: flex; gap: 0.45rem; align-items: center; }
        .bt-dot {
          width: 12px; height: 12px; border-radius: 50%; border: none; padding: 0;
          display: inline-block;
        }
        .bt-dot.red { background: #ff5f56; cursor: pointer; }
        .bt-dot.amber { background: #ffbd2e; }
        .bt-dot.green { background: #27c93f; }
        .bt-title { font-size: 0.78rem; color: #9fb0ba; text-align: center; }
        .bt-exit {
          justify-self: end;
          background: none;
          border: 1px solid #2b343b;
          border-radius: 4px;
          color: #8c9ca6;
          font: inherit;
          font-size: 0.72rem;
          padding: 0.18rem 0.55rem;
          cursor: pointer;
        }
        .bt-exit:hover { color: #ff6b6b; border-color: #ff6b6b; }
        .bt-top-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.6rem 1rem;
          margin: 0.85rem 1rem 0;
          padding: 0.55rem 0.85rem;
          background: #0f1417;
          border: 1px solid #2b343b;
          border-radius: 8px;
          font-size: 0.78rem;
        }
        .bt-top-prompt { white-space: nowrap; }
        .bt-quick-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
        }
        .bt-quick-btn {
          background: transparent;
          border: none;
          padding: 0.15rem 0.28rem;
          color: #8fa1ac;
          font: inherit;
          font-size: 0.72rem;
          cursor: pointer;
          transition: color 140ms ease;
        }
        .bt-quick-btn:hover,
        .bt-quick-btn:focus-visible {
          color: var(--bt-accent);
          outline: none;
        }
        .bt-input {
          flex: 1;
          min-width: 100px;
          background: transparent;
          border: none;
          color: #e6eef2;
          caret-color: var(--bt-accent);
          font: inherit;
          font-size: 0.78rem;
          padding: 0;
          outline: none;
        }
        .bt-input::placeholder { color: #54646e; }
        .bt-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.85fr) minmax(280px, 1fr);
          gap: 0.9rem;
          padding: 0.9rem 1rem;
        }
        .bt-left-pane {
          background: #0f1417;
          border: 1px solid var(--bt-accent);
          border-radius: 10px;
          padding: 1.15rem 1.25rem;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: border-color 180ms ease;
        }
        .bt-ascii-banner {
          margin: 0;
          color: var(--bt-accent);
          font-size: clamp(0.42rem, 1.08vw, 0.8rem);
          line-height: 1.15;
          overflow-x: auto;
          font-family: inherit;
        }
        .bt-history {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          font-size: 0.78rem;
          line-height: 1.55;
        }
        .bt-block { display: flex; flex-direction: column; gap: 0.1rem; }
        .bt-cmd-text { color: #edf4f7; }
        .bt-out { color: #c5d1d8; white-space: pre-wrap; word-break: break-word; }
        .bt-out.ok { color: var(--bt-accent-soft); }
        .bt-out.err { color: #ff6b6b; }
        .bt-live-prompt { display: flex; align-items: center; gap: 0.45rem; }
        .bt-right-pane {
          background: #0f1417;
          border: 1px solid #2b343b;
          border-radius: 10px;
          padding: 1.15rem 1.2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.25rem;
          min-width: 0;
        }
        .bt-logo { text-align: center; line-height: 1.18; font-size: 0.74rem; }
        .bt-logo pre { margin: 0; font-family: inherit; }
        .bt-logo-top { color: var(--bt-accent); }
        .bt-logo-bot { color: var(--bt-logo-bot); }
        .bt-neofetch { font-size: 0.76rem; line-height: 1.55; }
        .bt-nf-head { font-weight: 600; }
        .bt-kv {
          margin: 0.35rem 0 0;
          display: grid;
          grid-template-columns: 78px 1fr;
          gap: 0.16rem 0.5rem;
        }
        .bt-kv dt { color: #8fa1ac; }
        .bt-kv dd { margin: 0; color: #dbe4e9; word-break: break-word; }
        .bt-metrics { font-size: 0.74rem; display: flex; flex-direction: column; gap: 0.35rem; }
        .bt-metrics-title { margin-bottom: 0.15rem; letter-spacing: 0.03em; }
        .bt-bar-row {
          display: grid;
          grid-template-columns: auto 1fr auto;
          gap: 0.55rem;
          align-items: center;
        }
        .bt-bar-gfx { color: var(--bt-accent); letter-spacing: -0.04em; }
        .bt-bar-label { color: #dbe4e9; }
        .bt-bar-pct { color: #9fb0ba; font-variant-numeric: tabular-nums; }
        .bt-statusbar {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem 1.1rem;
          padding: 0.55rem 1rem;
          background: #101518;
          border-top: 1px solid #263038;
          font-size: 0.72rem;
          color: #8496a1;
        }
        .bt-statusbar span:not(:last-child)::after {
          content: '|';
          margin-left: 1.1rem;
          color: #2f3b43;
        }
        .bt-accent { color: var(--bt-accent); }
        .bt-blue { color: #67b0e8; }
        .bt-muted { color: #7c8d98; }
        @media (max-width: 860px) {
          .bt-grid { grid-template-columns: 1fr; }
          .bt-statusbar span:not(:last-child)::after { display: none; }
        }
      `}</style>
    </div>
  )
}
