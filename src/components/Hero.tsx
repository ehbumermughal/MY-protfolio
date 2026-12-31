import { motion } from 'framer-motion'
import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile, socials, stats } from '../data/portfolio'
import { Terminal } from './Terminal'
import { GithubIcon, LinkedinIcon, XIcon } from './ui'

/** Types each word, pauses, deletes it, then moves to the next. */
function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    let delay = deleting ? 40 : 85
    if (!deleting && text === word) delay = 1800
    if (deleting && text === '') delay = 350

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => i + 1)
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, index, words])

  return text
}

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero() {
  const role = useTypewriter(profile.roles)
  const socialLinks = [
    { href: socials.github, label: 'GitHub', Icon: GithubIcon },
    { href: socials.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: socials.x, label: 'X', Icon: XIcon },
  ].filter((s) => s.href)

  return (
    <section id="top" className="relative flex min-h-screen items-center pt-28 pb-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          {profile.available && (
            <motion.div
              custom={0}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-term/25 bg-term/5 px-4 py-1.5 font-mono text-xs text-term"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-term opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-term" />
              </span>
              {profile.availability}
            </motion.div>
          )}

          <motion.p custom={1} variants={fade} initial="hidden" animate="show" className="mb-3 font-mono text-primary">
            Hi, my name is
          </motion.p>

          <motion.h1
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="font-display text-5xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-5 flex h-9 items-center font-mono text-xl text-slate-200 sm:text-2xl"
          >
            <span className="mr-2 text-primary">&gt;</span>
            {role}
            <span className="ml-1 inline-block h-6 w-[3px] animate-blink bg-primary" />
          </motion.div>

          <motion.p
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div custom={5} variants={fade} initial="hidden" animate="show" className="mt-9 flex flex-wrap gap-4">
            <a
              href="#work"
              className="glow-btn group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-bg transition hover:-translate-y-0.5"
            >
              View my work
              <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]"
            >
              <Mail size={18} /> Contact me
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 font-mono text-sm text-slate-300 transition hover:text-primary"
              >
                <Download size={16} /> resume.pdf
              </a>
            )}
          </motion.div>

          <motion.div
            custom={6}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-bold text-white">{s.value}</div>
                <div className="mt-1 font-mono text-xs text-slate-500 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
            {socialLinks.length > 0 && (
              <div className="flex gap-2">
                {socialLinks.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-slate-400 transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    <Icon width={18} height={18} />
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-primary/25 via-accent/15 to-pink/10 blur-3xl" />
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <Terminal />
          </motion.div>
          <p className="mt-4 text-center font-mono text-xs text-slate-600">
            ↑ it's interactive — click and type <span className="text-slate-400">help</span>
          </p>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border border-white/15 pt-2">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-primary"
          />
        </div>
      </motion.a>
    </section>
  )
}
