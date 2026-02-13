import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Marko P.',
    role: 'Redoviti klijent od 2015.',
    text: 'Konačno sam pronašao brijačnicu gdje ne moram objašnjavati svaki put iznova što želim. Dečki me znaju, znaju moj stil i uvijek isporuče vrhunski rezultat.',
    stars: 5,
  },
  {
    name: 'Ana K.',
    role: 'Klijentica od 2018.',
    text: 'Već godinama dolazim kod gospođe za frizuru i svaki put izađem presretna. Osjećaj kad uđeš u salon i dočeka te netko tko te zaista poznaje — to je neprocjenjivo.',
    stars: 5,
  },
  {
    name: 'Ivan S.',
    role: 'Klijent od 2020.',
    text: 'Probao sam mnoge salone prije Andive. Razlika je nebo i zemlja. Ovdje se osjećaš kao da si došao kod prijatelja koji je ujedno i majstor svog zanata.',
    stars: 5,
  },
  {
    name: 'Petra M.',
    role: 'Klijentica od 2012.',
    text: 'Tri generacije znanja se stvarno osjete. Od savjeta za njegu do same frizure — profesionalnost na svakom koraku, ali s toplinom doma.',
    stars: 5,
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

export default function Testimonials() {
  return (
    <section id="recenzije" className="relative overflow-hidden bg-stone-900 py-32 lg:py-40 grain">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <FadeIn>
          <div className="mb-20 text-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="editorial-line" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-gold-400">
                Recenzije
              </span>
              <div className="editorial-line" />
            </div>
            <h2 className="font-serif text-4xl font-bold leading-tight text-stone-100 md:text-5xl">
              Što kažu <span className="italic text-gold-400">naši klijenti</span>
            </h2>
          </div>
        </FadeIn>

        {/* Testimonials grid — magazine-style asymmetric */}
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div className={`group border border-stone-800/50 bg-stone-950/50 p-8 transition-all duration-500 hover:border-gold-400/20 lg:p-12 ${i === 0 ? 'md:row-span-1' : ''}`}>
                {/* Quote icon */}
                <Quote
                  size={32}
                  className="mb-6 text-gold-400/15"
                  strokeWidth={1}
                />

                {/* Stars */}
                <div className="mb-6 flex gap-1">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="fill-gold-400 text-gold-400"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-base font-light leading-relaxed text-stone-300">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-400/10 font-serif text-sm font-bold text-gold-400">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-stone-200">{t.name}</p>
                    <p className="text-xs font-light text-stone-600">{t.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
