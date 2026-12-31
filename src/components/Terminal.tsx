import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { education, experience, profile, projects, skillGroups, socials } from '../data/portfolio'

type Line = { id: number; kind: 'input' | 'output'; content: ReactNode }

const sections = ['about', 'work', 'skills', 'experience', 'contact']

const commandHelp: [string, string][] = [
  ['help', 'list all commands'],
  ['whoami', 'who am I?'],
  ['skills', 'my tech stack'],
  ['projects', 'things I have built'],
  ['experience', 'my work experience'],
  ['education', 'where I study'],
  ['contact', 'how to reach me'],
  ['goto <section>', 'jump to a section'],
  ['clear', 'clear the terminal'],
]

const C = ({ children }: { children: ReactNode }) => <span className="text-primary">{children}</span>
const Dim = ({ children }: { children: ReactNode }) => <span className="text-slate-500">{children}</span>

function Link({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-accent underline-offset-2 hover:underline">
      {children}
    </a>
  )
}

function run(raw: string): ReactNode | 'clear' {
  const [cmd = '', ...args] = raw.trim().split(/\s+/)
  switch (cmd.toLowerCase()) {
    case '':
      return null
    case 'help':
      return (
        <div className="grid gap-0.5">
          <span>Available commands:</span>
          {commandHelp.map(([c, d]) => (
            <span key={c}>
              <C>{c.padEnd(16, ' ')}</C>
              <Dim>{d}</Dim>
            </span>
          ))}
        </div>
      )
    case 'whoami':
    case 'about':
      return (
        <span>
          <span className="text-white">{profile.name}</span> — {profile.title}.<br />
          {profile.tagline}
        </span>
      )
    case 'skills':
    case 'stack':
      return (
        <div className="grid gap-0.5">
          {skillGroups.map((g) => (
            <span key={g.title}>
              <C>{g.title.padEnd(15, ' ')}</C>
              {g.items.join(', ')}
            </span>
          ))}
        </div>
      )
    case 'projects':
    case 'ls':
      return (
        <div className="grid gap-0.5">
          {projects.map((p, i) => (
            <span key={p.title}>
              <Dim>[{i + 1}]</Dim> <span className="text-white">{p.title}</span> <Dim>— {p.category}</Dim>
            </span>
          ))}
          <Dim>→ type `goto work` to see the details</Dim>
        </div>
      )
    case 'experience':
      return (
        <div className="grid gap-0.5">
          {experience.map((e) => (
            <span key={e.role + e.period}>
              <C>{e.period}</C> {e.role}
              {e.company && <Dim> @ {e.company}</Dim>}
            </span>
          ))}
        </div>
      )
    case 'education':
      return (
        <span>
          <C>{education.status}</C> <Dim>@</Dim> {education.institution}
        </span>
      )
    case 'contact':
    case 'socials':
      if (!profile.email && !socials.github && !socials.linkedin)
        return <span>Send me a message with the form in the contact section — type <C>goto contact</C>.</span>
      return (
        <div className="grid gap-0.5">
          {profile.email && (
            <span>
              <C>email    </C>
              <Link href={`mailto:${profile.email}`}>{profile.email}</Link>
            </span>
          )}
          {socials.github && (
            <span>
              <C>github   </C>
              <Link href={socials.github}>{socials.github.replace('https://', '')}</Link>
            </span>
          )}
          {socials.linkedin && (
            <span>
              <C>linkedin </C>
              <Link href={socials.linkedin}>{socials.linkedin.replace('https://', '')}</Link>
            </span>
          )}
        </div>
      )
    case 'goto':
    case 'cd': {
      const target = (args[0] ?? '').toLowerCase().replace(/^projects$/, 'work')
      if (!sections.includes(target)) return <span>usage: goto {'<'}{sections.join(' | ')}{'>'}</span>
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
      return <Dim>navigating to /{target} …</Dim>
    }
    case 'date':
      return <span>{new Date().toString()}</span>
    case 'echo':
      return <span>{args.join(' ')}</span>
    case 'sudo':
      return <span className="text-pink">Nice try 😄 — permission denied. Type `contact` to reach me instead.</span>
    case 'clear':
    case 'cls':
      return 'clear'
    default:
      return (
        <span>
          <span className="text-pink">command not found:</span> {cmd}. Type <C>help</C> to see what I can do.
        </span>
      )
  }
}

const bootLines: ReactNode[] = [
  <Dim key="b1">booting portfolio v2026.1 …</Dim>,
  <span key="b2">
    <span className="text-term">✔</span> loaded modules: react · next · node · nest · postgres
  </span>,
  ...(profile.available
    ? [
        <span key="b3">
          <span className="text-term">✔</span> status: <span className="text-term">open to work</span>
        </span>,
      ]
    : []),
  <span key="b4">
    Welcome! Type <C>help</C> to explore, or try <C>projects</C>.
  </span>,
]

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([])
  const [booted, setBooted] = useState(false)
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const nextId = useRef(0)
  const body = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  const push = (kind: Line['kind'], content: ReactNode) =>
    setLines((l) => [...l, { id: nextId.current++, kind, content }])

  // Boot sequence: print lines one by one
  useEffect(() => {
    const timers = bootLines.map((line, i) => setTimeout(() => push('output', line), 450 + i * 420))
    timers.push(setTimeout(() => setBooted(true), 450 + bootLines.length * 420))
    return () => timers.forEach(clearTimeout)
  }, [])

  // Keep the newest line visible (scroll the terminal only, never the page)
  useEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight
  }, [lines])

  const submit = () => {
    const cmd = value
    push('input', cmd)
    setValue('')
    setCursor(-1)
    if (cmd.trim()) setHistory((h) => [cmd, ...h])
    const out = run(cmd)
    if (out === 'clear') setLines([])
    else if (out) push('output', out)
  }

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit()
    else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(cursor + 1, history.length - 1)
      if (history[next] !== undefined) {
        setCursor(next)
        setValue(history[next])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = cursor - 1
      setCursor(Math.max(next, -1))
      setValue(next >= 0 ? history[next] : '')
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const names = commandHelp.map(([c]) => c.split(' ')[0])
      const match = names.find((n) => value && n.startsWith(value.toLowerCase()))
      if (match) setValue(match)
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    }
  }

  const prompt = (
    <span className="shrink-0">
      <span className="text-term">guest@{profile.handle}</span>
      <span className="text-slate-500">:</span>
      <span className="text-accent">~</span>
      <span className="text-slate-500">$ </span>
    </span>
  )

  return (
    <div
      className="glass overflow-hidden rounded-2xl shadow-2xl shadow-primary/10"
      onClick={() => input.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-slate-500">
          {profile.handle} — zsh — 80×24
        </span>
      </div>

      <div
        ref={body}
        className="h-[340px] overflow-y-auto p-5 font-mono text-[13px] leading-relaxed text-slate-300 sm:h-[380px]"
      >
        {lines.map((l) => (
          <div key={l.id} className="mb-1.5 break-words whitespace-pre-wrap">
            {l.kind === 'input' ? (
              <div className="flex">
                {prompt}
                <span className="text-white">{l.content}</span>
              </div>
            ) : (
              l.content
            )}
          </div>
        ))}

        {booted && (
          <label className="flex items-center">
            {prompt}
            <input
              ref={input}
              id="terminal-command"
              name="command"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal command"
              className="w-full bg-transparent text-white caret-primary outline-none"
            />
          </label>
        )}
        {!booted && <span className="inline-block h-4 w-2 animate-blink bg-primary align-middle" />}
      </div>
    </div>
  )
}
