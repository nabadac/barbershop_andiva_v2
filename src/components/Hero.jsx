import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden grain">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950" />

      {/* Decorative geometric elements */}
      <div className="absolute top-20 right-12 hidden h-72 w-72 border border-gold-400/10 lg:block" />
      <div className="absolute bottom-32 left-16 hidden h-48 w-48 border border-gold-400/5 lg:block" />
      <div className="absolute top-1/3 right-1/4 hidden h-px w-32 bg-gold-400/20 lg:block" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 lg:px-12">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-4"
          >
            <div className="editorial-line" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-gold-400">
              Od 1993. godine
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-stone-100 sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Tri generacije.
            <br />
            <span className="italic text-gold-400">Jedna strast.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 max-w-xl text-lg font-light leading-relaxed text-stone-400 md:text-xl"
          >
            Obiteljski frizerski salon i brijačnica u kojem svaki klijent
            postaje dio obitelji. Više od tri desetljeća posvećenosti
            savršenoj frizuri.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center"
          >
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center bg-gold-400 px-10 py-4 text-sm font-semibold tracking-[0.15em] uppercase text-stone-950 transition-all duration-300 hover:bg-gold-300"
            >
              Zatražite termin
            </a>
            <a
              href="#o-nama"
              className="inline-flex items-center justify-center gap-2 text-sm font-light tracking-[0.1em] uppercase text-stone-500 transition-colors duration-300 hover:text-gold-400"
            >
              Saznajte više
            </a>
          </motion.div>
        </div>

        {/* Side accent — editorial vertical text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute right-12 top-1/2 hidden -translate-y-1/2 lg:block"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-stone-700 [writing-mode:vertical-lr]">
            Brijačnica & Frizerski salon
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-stone-600" />
        </motion.div>
      </motion.div>
    </section>
  )
}
