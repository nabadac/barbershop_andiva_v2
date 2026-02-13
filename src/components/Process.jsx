import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Phone, MessageSquare, Scissors, Sparkles } from 'lucide-react'

const steps = [
  {
    icon: Phone,
    number: '01',
    title: 'Kontaktirajte nas',
    text: 'Nazovite ili nam pošaljite poruku. Javite nam što trebate — šišanje, brijanje, frizuru, bojanje — sve dogovorimo unaprijed.',
  },
  {
    icon: MessageSquare,
    number: '02',
    title: 'Konzultacija',
    text: 'Na početku svakog posjeta razgovaramo s vama. Saslušamo vaše želje, predložimo opcije i zajedno odlučimo što je najbolje.',
  },
  {
    icon: Scissors,
    number: '03',
    title: 'Majstorska usluga',
    text: 'Bez žurbe, s punom pažnjom. Koristimo kvalitetne proizvode i tehnike usavršavane kroz tri generacije.',
  },
  {
    icon: Sparkles,
    number: '04',
    title: 'Rezultat koji traje',
    text: 'Izlazite sa osmijehom i frizurom koja izgleda savršeno ne samo danas, nego i tjednima nakon posjeta.',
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

export default function Process() {
  return (
    <section id="proces" className="relative bg-stone-950 py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <FadeIn>
          <div className="mb-6 flex items-center gap-4">
            <div className="editorial-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-gold-400">
              Kako funkcioniramo
            </span>
          </div>
          <div className="grid lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-4xl font-bold leading-tight text-stone-100 md:text-5xl">
                Jednostavan put do{' '}
                <span className="italic text-gold-400">savršene frizure</span>
              </h2>
            </div>
            <div className="mt-6 lg:col-span-5 lg:col-start-8 lg:mt-0">
              <p className="text-lg font-light leading-relaxed text-stone-400">
                Bez kompliciranja. Četiri koraka od prvog kontakta do frizure
                kojom ćete se ponositi.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Steps */}
        <div className="mt-24">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1}>
              <div className={`grid items-center gap-8 border-t border-stone-800/50 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16 ${i === steps.length - 1 ? 'border-b' : ''}`}>
                {/* Number */}
                <div className="lg:col-span-1">
                  <span className="font-serif text-sm font-light text-gold-400/40">
                    {step.number}
                  </span>
                </div>

                {/* Icon + Title */}
                <div className="flex items-center gap-5 lg:col-span-4">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center border border-stone-800">
                    <step.icon size={22} className="text-gold-400" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-stone-100">
                    {step.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="text-base font-light leading-relaxed text-stone-500">
                    {step.text}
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
