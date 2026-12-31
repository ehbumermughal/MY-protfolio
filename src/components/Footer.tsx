import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 font-mono text-xs text-slate-500 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} <span className="text-slate-300">{profile.name}</span> · Designed & built with{' '}
          <span className="text-primary">React</span> + <span className="text-accent">Framer Motion</span>
        </p>
        <a href="#top" className="group flex items-center gap-2 transition hover:text-primary">
          back to top
          <span className="rounded-lg border border-white/10 p-1.5 transition group-hover:-translate-y-1 group-hover:border-primary/40">
            <ArrowUp size={14} />
          </span>
        </a>
      </div>
    </footer>
  )
}
