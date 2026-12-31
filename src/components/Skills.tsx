import { CodeXml, Database, Server } from 'lucide-react'
import { skillGroups } from '../data/portfolio'
import { Chip, Reveal, SectionHeading, trackSpotlight } from './ui'

const icons = { frontend: CodeXml, backend: Server, database: Database }
const tints = ['text-primary bg-primary/10', 'text-accent bg-accent/10', 'text-pink bg-pink/10', 'text-term bg-term/10']

export function Skills() {
  const all = skillGroups.flatMap((g) => g.items)
  // Repeat the list so the scrolling strip is always wider than the screen
  const strip: string[] = []
  while (strip.length < 14) strip.push(...all)

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="tech stack"
          title={<>The tools I <span className="text-gradient">work with</span></>}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon]
            return (
              <Reveal key={g.title} delay={i * 0.08}>
                <div onMouseMove={trackSpotlight} className="spotlight glass h-full rounded-2xl p-6 transition hover:-translate-y-1">
                  <div className={`mb-5 inline-flex rounded-xl p-3 ${tints[i % tints.length]}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-4 font-display text-xl font-semibold text-white">{g.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      <div className="marquee-mask mt-16 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...strip, ...strip].map((s, i) => (
            <span key={i} className="rounded-full border border-white/8 bg-white/[0.02] px-5 py-2 font-mono text-sm whitespace-nowrap text-slate-400">
              <span className="mr-2 text-primary">◆</span>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
