import { CircleCheck } from 'lucide-react'
import { education, experience, profile, skillGroups } from '../data/portfolio'
import { Reveal, SectionHeading, trackSpotlight } from './ui'

const K = ({ children }: { children: string }) => <span className="text-accent">{children}</span>
const S = ({ children }: { children: string }) => <span className="text-term">'{children}'</span>
const P = ({ children }: { children: string }) => <span className="text-primary">{children}</span>

export function About() {
  const stack = skillGroups.flatMap((g) => g.items)

  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="01" label="about me" title={<>From the interface <span className="text-gradient">to the database.</span></>} />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-5 text-lg leading-relaxed">
              {profile.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            {profile.highlights.length > 0 && (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {profile.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-slate-300">
                    <CircleCheck size={20} className="mt-0.5 shrink-0 text-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>

          <Reveal delay={0.15}>
            <div onMouseMove={trackSpotlight} className="spotlight glass overflow-hidden rounded-2xl">
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <span className="ml-3 rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-xs text-slate-400">developer.ts</span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-slate-300">
                <code>
                  <K>const</K> <P>developer</P> = {'{'}
                  {'\n'}  name: <S>{profile.name}</S>,
                  {'\n'}  role: <S>{profile.title}</S>,
                  {profile.location && (
                    <>
                      {'\n'}  location: <S>{profile.location}</S>,
                    </>
                  )}
                  {'\n'}  stack: [{stack.map((s, i) => (
                    <span key={s}>
                      {i % 3 === 0 && '\n    '}
                      <S>{s}</S>
                      {i < stack.length - 1 && ', '}
                    </span>
                  ))}
                  {'\n'}  ],
                  {experience[0] && (
                    <>
                      {'\n'}  experience: <S>{experience[0].period}</S>,
                    </>
                  )}
                  {'\n'}  studying: <S>{education.institution}</S>,
                  {'\n'}{'}'}
                  {'\n\n'}
                  <span className="text-slate-600">// let's build something together</span>
                  {'\n'}
                  <P>developer</P>.<span className="text-pink">connect</span>()
                </code>
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
