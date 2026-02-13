import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const milestones = [
  { year: '1993', text: 'Baka otvara prvi salon i postavlja temelje obiteljskog posla.' },
  { year: '2005', text: 'Majka preuzima salon i donosi nove frizerske tehnike.' },
  { year: '2018', text: 'Sin se pridružuje obitelji kao brijač — tri generacije pod jednim krovom.' },
  { year: 'Danas', text: 'Više od 30 godina iskustva, tisuće zadovoljnih klijenata.' },
]

const team = [
  {
    name: 'Baka',
    role: 'Frizerka — osnivačica',
    description: 'Pokrenula je sve. Njezino iskustvo i ljubav prema zanatu postali su temelj svega što Andiva danas predstavlja.',
  },
  {
    name: 'Majka',
    role: 'Frizerka',
    description: 'Naslijedila je strast i dodala vlastiti pečat. Stručnjakinja za ženske frizure, bojanje i moderne tehnike.',
  },
  {
    name: 'Sin',
    role: 'Brijač',
    description: 'Nova generacija s poštovanjem prema tradiciji. Specijalist za muške frizure, brijanje i moderan grooming.',
  },
]

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="o-nama" className="relative bg-stone-950 py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <FadeIn>
          <div className="grid lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <div className="mb-6 flex items-center gap-4">
                <div className="editorial-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-gold-400">
                  O nama
                </span>
              </div>
              <h2 className="font-serif text-4xl font-bold leading-tight text-stone-100 md:text-5xl">
                Obitelj koja <span className="italic text-gold-400">živi</span> svoj zanat
              </h2>
            </div>
            <div className="mt-8 lg:col-span-6 lg:col-start-7 lg:mt-4">
              <p className="text-lg font-light leading-relaxed text-stone-400">
                Andiva nije samo salon — to je priča o obitelji koja je svoj život
                posvetila tome da ljudi izgledaju i osjećaju se najbolje. Od bake
                koja je 1993. otvorila prva vrata, preko majke koja je donijela
                inovacije, do sina koji nastavlja tradiciju kao brijač.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="mt-24">
          <FadeIn>
            <div className="grid gap-px bg-stone-800/30 sm:grid-cols-2 lg:grid-cols-4">
              {milestones.map((m, i) => (
                <div key={m.year} className="bg-stone-950 p-8 lg:p-10">
                  <span className="font-serif text-3xl font-bold text-gold-400">
                    {m.year}
                  </span>
                  <p className="mt-4 text-sm font-light leading-relaxed text-stone-500">
                    {m.text}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Team — editorial layout */}
        <div className="mt-24 grid gap-8 lg:grid-cols-3">
          {team.map((member, i) => (
            <FadeIn key={member.name} delay={i * 0.15}>
              <div className="group border border-stone-800/50 p-8 transition-all duration-500 hover:border-gold-400/20 lg:p-10">
                {/* Avatar placeholder */}
                <div className="mb-8 flex h-20 w-20 items-center justify-center border border-stone-800 bg-stone-900 font-serif text-2xl font-bold text-gold-400/40 transition-colors duration-300 group-hover:border-gold-400/30 group-hover:text-gold-400/60">
                  {member.name.charAt(0)}
                </div>

                <h3 className="font-serif text-xl font-semibold text-stone-100">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.15em] uppercase text-gold-400">
                  {member.role}
                </p>
                <p className="mt-5 text-sm font-light leading-relaxed text-stone-500">
                  {member.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Stat strip */}
        <FadeIn>
          <div className="mt-24 grid gap-px bg-stone-800/30 sm:grid-cols-3">
            {[
              { value: '30+', label: 'Godina iskustva' },
              { value: '3', label: 'Generacije frizera' },
              { value: '1000+', label: 'Zadovoljnih klijenata' },
            ].map((stat) => (
              <div key={stat.label} className="bg-stone-950 px-8 py-12 text-center">
                <span className="font-serif text-5xl font-bold text-gold-400">
                  {stat.value}
                </span>
                <p className="mt-3 text-sm font-light tracking-[0.1em] uppercase text-stone-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
