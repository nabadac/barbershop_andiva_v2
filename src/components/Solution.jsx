import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Scissors, Heart, Clock, Award } from 'lucide-react'

const benefits = [
  {
    icon: Heart,
    title: 'Osobni pristup',
    text: 'Pamtimo vašu frizuru, vaše preferencije i vaš stil. Svaki posjet je nastavak prethodnog — ne počinjemo od nule.',
  },
  {
    icon: Scissors,
    title: 'Majstorstvo zanata',
    text: 'Tri generacije frizera. Znanje koje se prenosi s koljena na koljeno, obogaćeno modernim tehnikama.',
  },
  {
    icon: Clock,
    title: 'Bez žurbe',
    text: 'Vaš termin je vaš. Posvećujemo vam punu pažnju bez gledanja na sat i bez pritiska redova.',
  },
  {
    icon: Award,
    title: '30+ godina iskustva',
    text: 'Od 1993. godine gradimo reputaciju na kvaliteti, povjerenju i rezultatima koji govore sami za sebe.',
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

export default function Solution() {
  return (
    <section id="usluge" className="relative overflow-hidden bg-stone-900 py-32 lg:py-40 grain">
      {/* Decorative corner lines */}
      <div className="absolute top-12 left-12 hidden h-24 w-24 border-t border-l border-gold-400/10 lg:block" />
      <div className="absolute bottom-12 right-12 hidden h-24 w-24 border-b border-r border-gold-400/10 lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header — asymmetric layout */}
        <div className="mb-24 grid lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-3">
            <FadeIn>
              <div className="text-center">
                <div className="mb-6 flex items-center justify-center gap-4">
                  <div className="editorial-line" />
                  <span className="text-xs font-medium tracking-[0.25em] uppercase text-gold-400">
                    Rješenje
                  </span>
                  <div className="editorial-line" />
                </div>
                <h2 className="font-serif text-4xl font-bold leading-tight text-stone-100 md:text-5xl lg:text-6xl">
                  Salon u kojem ste <br className="hidden md:block" />
                  <span className="italic text-gold-400">vi</span> na prvom mjestu
                </h2>
                <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-stone-400">
                  U Andivi svaki klijent ima ime, a ne broj. Kombiniramo desetljeća
                  iskustva s pažnjom prema detaljima koja dolazi samo iz obiteljskog posla.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {benefits.map((benefit, i) => (
            <FadeIn key={benefit.title} delay={i * 0.1}>
              <div className="group flex gap-6 border border-stone-800/50 bg-stone-950/50 p-8 transition-all duration-500 hover:border-gold-400/30 lg:p-12">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center border border-gold-400/30 transition-colors duration-300 group-hover:border-gold-400 group-hover:bg-gold-400/5">
                    <benefit.icon size={20} className="text-gold-400" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-stone-100">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-stone-500">
                    {benefit.text}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
