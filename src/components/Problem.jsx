import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const painPoints = [
  {
    number: '01',
    title: 'Bezlični saloni',
    text: 'Sjedite u redu, čekate, i kad konačno dođete na red — frizer vas ne poznaje, ne sluša i žuri na sljedećeg klijenta.',
  },
  {
    number: '02',
    title: 'Nepredvidivi rezultati',
    text: 'Svaki put iznova objašnjavate što želite. Svaki put dobijete nešto drugačije. Frustracija umjesto zadovoljstva.',
  },
  {
    number: '03',
    title: 'Nedostatak iskustva',
    text: 'Mladi frizeri bez mentorstva. Trendovi bez temelja. Tehnika bez godina prakse iza sebe.',
  },
]

function FadeInSection({ children, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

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

export default function Problem() {
  return (
    <section className="relative overflow-hidden bg-stone-950 py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <FadeInSection>
              <div className="mb-6 flex items-center gap-4">
                <div className="editorial-line" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-gold-400">
                  Problem
                </span>
              </div>
              <h2 className="font-serif text-4xl font-bold leading-tight text-stone-100 md:text-5xl">
                Znate li <span className="italic text-gold-400">taj osjećaj</span> kada
                izađete iz salona nezadovoljni?
              </h2>
            </FadeInSection>
          </div>

          <div className="lg:col-span-7">
            <FadeInSection delay={0.2}>
              <p className="text-lg font-light leading-relaxed text-stone-400 lg:mt-16">
                Većina ljudi trpi prosječne frizure jer ne znaju da postoji bolje.
                Saloni koji gledaju na vas kao na broj u redu, a ne kao na osobu.
                Frizeri koji ne ulažu u sebe i svoj zanat. To nije ono što zaslužujete.
              </p>
            </FadeInSection>
          </div>
        </div>

        {/* Pain points grid */}
        <div className="mt-24 grid gap-px bg-stone-800/30 md:grid-cols-3">
          {painPoints.map((point, i) => (
            <FadeInSection key={point.number} delay={0.1 * i}>
              <div className="bg-stone-950 p-10 lg:p-14">
                <span className="font-serif text-5xl font-bold text-gold-400/20">
                  {point.number}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-stone-100">
                  {point.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-stone-500">
                  {point.text}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  )
}
