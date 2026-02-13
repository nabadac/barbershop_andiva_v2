import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="kontakt" className="relative overflow-hidden bg-stone-900 py-32 lg:py-44 grain">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
      <div className="absolute top-16 right-16 hidden h-40 w-40 border border-gold-400/5 lg:block" />
      <div className="absolute bottom-16 left-16 hidden h-32 w-32 border border-gold-400/5 lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="mb-8 flex items-center justify-center gap-4">
            <div className="editorial-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-gold-400">
              Zakažite posjet
            </span>
            <div className="editorial-line" />
          </div>

          <h2 className="mx-auto max-w-4xl font-serif text-4xl font-bold leading-tight text-stone-100 md:text-5xl lg:text-6xl">
            Spremni za frizuru <br className="hidden md:block" />
            <span className="italic text-gold-400">kakvu zaslužujete?</span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-stone-400">
            Javite nam se i dogovorite termin. Bilo da trebate klasično brijanje,
            modernu frizuru, bojanje ili savjet — tu smo za vas. Obiteljski,
            profesionalno, bez kompromisa.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center"
          >
            <a
              href="tel:+385991234567"
              className="group inline-flex items-center gap-3 bg-gold-400 px-10 py-4 text-sm font-semibold tracking-[0.15em] uppercase text-stone-950 transition-all duration-300 hover:bg-gold-300"
            >
              Zatražite termin
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="tel:+385991234567"
              className="text-sm font-light tracking-wide text-stone-500 transition-colors hover:text-gold-400"
            >
              ili nazovite: +385 99 123 4567
            </a>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 text-xs font-light tracking-[0.1em] uppercase text-stone-700"
          >
            Obiteljski salon od 1993. &middot; Tri generacije &middot; Vaše zadovoljstvo je naš ponos
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
