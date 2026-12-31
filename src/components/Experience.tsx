import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap, MapPin } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { education, experience } from '../data/portfolio'
import { Chip, Reveal, SectionHeading, trackSpotlight } from './ui'

function Item({ delay, children }: { delay: number; children: ReactNode }) {
  return (
    <Reveal delay={delay} className="relative pl-8 sm:pl-12">
      <span className="absolute top-7 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-primary bg-bg shadow-[0_0_14px_rgb(34_211_238/0.9)]" />
      <div onMouseMove={trackSpotlight} className="spotlight glass rounded-2xl p-6 sm:p-7">
        {children}
      </div>
    </Reveal>
  )
}

export function Experience() {
  const list = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] })
  const height = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })

  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="04" label="experience & education" title={<>Work & <span className="text-gradient">study</span></>} />

        <div ref={list} className="relative ml-2 sm:ml-4">
          <div className="absolute top-0 bottom-0 left-0 w-px bg-white/8" />
          <motion.div
            style={{ scaleY: height }}
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-gradient-to-b from-primary via-accent to-pink shadow-[0_0_12px_rgb(34_211_238/0.8)]"
          />

          <div className="space-y-10">
            {experience.map((e, i) => (
              <Item key={e.role + e.period} delay={i * 0.05}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="mb-1 flex items-center gap-1.5 font-mono text-xs text-slate-500">
                      <Briefcase size={13} /> Experience
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{e.role}</h3>
                    {(e.company || e.location) && (
                      <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                        {e.company && <span className="text-primary">{e.company}</span>}
                        {e.location && (
                          <span className="flex items-center gap-1.5 text-slate-500">
                            <MapPin size={14} /> {e.location}
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300">{e.period}</span>
                </div>
                {e.description && <p className="mt-4 leading-relaxed">{e.description}</p>}
                {e.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {e.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-slate-300">
                        <span className="text-primary">▹</span> {h}
                      </li>
                    ))}
                  </ul>
                )}
                {e.tech.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                )}
              </Item>
            ))}

            <Item delay={experience.length * 0.05}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="mb-1 flex items-center gap-1.5 font-mono text-xs text-slate-500">
                    <GraduationCap size={14} /> Education
                  </p>
                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{education.institution}</h3>
                </div>
                <span className="rounded-full border border-term/25 bg-term/5 px-3 py-1 font-mono text-xs text-term">{education.status}</span>
              </div>
            </Item>
          </div>
        </div>
      </div>
    </section>
  )
}
