import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Layers, Lock, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { projects, type Project } from '../data/portfolio'
import { Chip, GithubIcon, Reveal, SectionHeading, trackSpotlight } from './ui'

const palettes = [
  'from-primary/40 via-sky-500/10 to-transparent',
  'from-accent/40 via-fuchsia-500/10 to-transparent',
  'from-pink/35 via-rose-500/10 to-transparent',
  'from-term/30 via-emerald-500/10 to-transparent',
]

/** Screenshot if given, otherwise a generated "app window" preview so cards never look empty. */
function Preview({ project, index }: { project: Project; index: number }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
      />
    )
  }
  const host = project.liveUrl ? new URL(project.liveUrl).host : project.title.toLowerCase()
  return (
    <div className={`relative h-full w-full bg-gradient-to-br ${palettes[index % palettes.length]}`}>
      <div className="absolute inset-x-8 top-8 bottom-0 rounded-t-xl border border-white/10 bg-bg/80 p-4 shadow-2xl transition duration-700 group-hover:-translate-y-2">
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-3 truncate rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-500">{host}</span>
        </div>
        <div className="font-display text-2xl font-semibold text-white/90">{project.title}</div>
        <div className="mt-1 font-mono text-xs text-slate-500">{project.category}</div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="h-12 rounded-md bg-white/5" />
          <div className="h-12 rounded-md bg-white/5" />
          <div className="h-12 rounded-md bg-white/5" />
        </div>
        <div className="mt-2 h-16 rounded-md bg-gradient-to-r from-white/5 to-white/[0.02]" />
      </div>
    </div>
  )
}

function LiveLink({ project, className }: { project: Project; className: string }) {
  if (!project.liveUrl) return null
  return (
    <a href={project.liveUrl} target="_blank" rel="noreferrer" className={className}>
      <ExternalLink size={14} /> Live
    </a>
  )
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.article
      onMouseMove={trackSpotlight}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="spotlight group glass flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <button type="button" onClick={onOpen} className="relative block aspect-[16/10] w-full overflow-hidden text-left" aria-label={`Open ${project.title} details`}>
        <Preview project={project} index={index} />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <span className="font-mono text-xs text-primary">{project.category}</span>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
        <p className="mt-2 leading-relaxed">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
          {project.tech.length > 5 && <Chip>+{project.tech.length - 5}</Chip>}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3.5 py-2 font-mono text-xs font-medium text-primary transition hover:bg-primary/20"
          >
            Details <ArrowUpRight size={14} />
          </button>
          <LiveLink
            project={project}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-xs text-slate-300 transition hover:bg-white/5 hover:text-white"
          />
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-xs text-slate-300 transition hover:bg-white/5 hover:text-white">
              <GithubIcon width={14} height={14} /> Code
            </a>
          )}
          {project.loginRequired && (
            <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500" title="The live app asks you to sign in">
              <Lock size={12} /> Sign-in required
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function Details({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} details`}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="glass max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-surface/95 sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/5 p-6">
          <div>
            <p className="font-mono text-xs text-primary">{project.category}</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-white">{project.title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-7 p-6">
          <div>
            <h4 className="mb-2 flex items-center gap-2 font-mono text-sm text-accent"><Layers size={15} /> About the project</h4>
            <p className="leading-relaxed text-slate-300">{project.about}</p>
          </div>
          <div>
            <h4 className="mb-3 flex items-center gap-2 font-mono text-sm text-term"><Sparkles size={15} /> Key features</h4>
            <ul className="grid gap-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3 text-slate-200">
                  <span className="text-term">▹</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-sm text-pink">Tech stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>
          {(project.liveUrl || project.githubUrl) && (
            <div className="border-t border-white/5 pt-6">
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="glow-btn inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-bg">
                    <ExternalLink size={16} /> Visit live app
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 font-semibold text-white hover:bg-white/5">
                    <GithubIcon width={16} height={16} /> View code
                  </a>
                )}
              </div>
              {project.loginRequired && (
                <p className="mt-3 flex items-center gap-2 font-mono text-xs text-slate-500">
                  <Lock size={12} /> This is a company app: the live link opens a sign-in page.
                </p>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="work" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="live projects"
          title={<>Projects I've <span className="text-gradient">worked on</span></>}
          subtitle="Live web apps for EHB Technologies. Open any card to see what the app does and the tech behind it."
        />

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.12}>
              <ProjectCard project={p} index={i} onOpen={() => setOpen(p)} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <Details project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
