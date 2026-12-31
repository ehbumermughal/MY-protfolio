import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Loader, Mail, MapPin, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile, socials } from '../data/portfolio'
import { GithubIcon, LinkedinIcon, Reveal, SectionHeading, XIcon, trackSpotlight } from './ui'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'dev'

const field =
  'w-full rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3.5 text-white placeholder:text-slate-600 outline-none transition focus:border-primary/50 focus:bg-white/[0.05] focus:ring-4 focus:ring-primary/10'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    // Netlify Forms sirf deploy hone ke baad kaam karte hain; local pe sirf message dikhayein.
    if (import.meta.env.DEV) {
      setStatus('dev')
      return
    }
    setStatus('sending')
    try {
      const data = new FormData(form)
      const body = new URLSearchParams(data as unknown as Record<string, string>).toString()
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const socialLinks = [
    { href: socials.github, label: 'GitHub', Icon: GithubIcon },
    { href: socials.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: socials.x, label: 'X', Icon: XIcon },
  ].filter((s) => s.href)
  const hasSide = Boolean(profile.email || profile.location || socialLinks.length)

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="contact"
          title={<>Get in <span className="text-gradient">touch</span></>}
          subtitle="Have a project or a role in mind, or just want to say hi? Send me a message."
        />

        <div className={`grid gap-8 ${hasSide ? 'lg:grid-cols-[1fr_1.3fr]' : 'mx-auto max-w-2xl'}`}>
          {hasSide && (
          <Reveal className="space-y-4">
            {profile.email && (
            <div onMouseMove={trackSpotlight} className="spotlight glass rounded-2xl p-6">
              <p className="mb-1 font-mono text-xs text-slate-500">email</p>
              <div className="flex items-center justify-between gap-3">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 truncate text-lg text-white hover:text-primary">
                  <Mail size={20} className="shrink-0 text-primary" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email"
                  className="shrink-0 rounded-lg border border-white/8 p-2 text-slate-400 transition hover:border-primary/40 hover:text-primary"
                >
                  {copied ? <Check size={16} className="text-term" /> : <Copy size={16} />}
                </button>
              </div>
            </div>
            )}

            {profile.location && (
            <div onMouseMove={trackSpotlight} className="spotlight glass rounded-2xl p-6">
              <p className="mb-1 font-mono text-xs text-slate-500">location</p>
              <p className="flex items-center gap-3 text-lg text-white">
                <MapPin size={20} className="text-accent" /> {profile.location}
              </p>
            </div>
            )}

            {socialLinks.length > 0 && (
              <div className="flex gap-3">
                {socialLinks.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="glass flex flex-1 items-center justify-center gap-2 rounded-2xl p-4 font-mono text-sm text-slate-300 transition hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
                  >
                    <Icon width={18} height={18} /> {label}
                  </a>
                ))}
              </div>
            )}
          </Reveal>
          )}

          <Reveal delay={0.12}>
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={submit}
              onMouseMove={trackSpotlight}
              className="spotlight glass space-y-4 rounded-2xl p-6 sm:p-8"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don't fill this out: <input name="bot-field" autoComplete="off" tabIndex={-1} />
                </label>
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-xs text-slate-400">name</span>
                  <input name="name" autoComplete="name" required placeholder="John Doe" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-xs text-slate-400">email</span>
                  <input name="email" type="email" autoComplete="email" required placeholder="john@company.com" className={field} />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block font-mono text-xs text-slate-400">message</span>
                <textarea name="message" required rows={6} placeholder="Tell me about your project…" className={`${field} resize-none`} />
              </label>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="glow-btn group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-semibold text-bg transition hover:-translate-y-0.5 disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    <Loader size={18} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <Send size={17} className="transition group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <AnimatePresence mode="wait">
                {status !== 'idle' && status !== 'sending' && (
                  <motion.p
                    key={status}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className={`rounded-lg px-4 py-3 font-mono text-sm ${
                      status === 'sent'
                        ? 'bg-term/10 text-term'
                        : status === 'error'
                          ? 'bg-pink/10 text-pink'
                          : 'bg-amber-400/10 text-amber-300'
                    }`}
                  >
                    {status === 'sent' && '✔ Message sent! I will get back to you soon.'}
                    {status === 'error' &&
                      (profile.email
                        ? `✖ Something went wrong. Please email me directly at ${profile.email}.`
                        : '✖ Something went wrong. Please try again in a moment.')}
                    {status === 'dev' && 'ℹ Local preview: the form starts sending messages once the site is deployed on Netlify.'}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
