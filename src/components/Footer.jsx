import { Scissors, MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-stone-800/50 bg-stone-950">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <span className="font-serif text-2xl font-bold tracking-[0.15em] text-gold-400">
              ANDIVA
            </span>
            <p className="mt-4 text-sm font-light leading-relaxed text-stone-500">
              Obiteljski frizerski salon i brijačnica.
              Tri generacije posvećenosti savršenoj frizuri.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-stone-800 text-stone-500 transition-all duration-300 hover:border-gold-400/30 hover:text-gold-400"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-stone-800 text-stone-500 transition-all duration-300 hover:border-gold-400/30 hover:text-gold-400"
              >
                <Facebook size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-6 text-xs font-medium tracking-[0.2em] uppercase text-stone-300">
              Navigacija
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'O nama', href: '#o-nama' },
                { label: 'Usluge', href: '#usluge' },
                { label: 'Proces', href: '#proces' },
                { label: 'Recenzije', href: '#recenzije' },
                { label: 'Kontakt', href: '#kontakt' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-light text-stone-500 transition-colors duration-300 hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 text-xs font-medium tracking-[0.2em] uppercase text-stone-300">
              Kontakt
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gold-400/50" strokeWidth={1.5} />
                <span className="text-sm font-light text-stone-500">
                  Ulica primjer 10,<br />10000 Zagreb, Hrvatska
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="flex-shrink-0 text-gold-400/50" strokeWidth={1.5} />
                <a href="tel:+385991234567" className="text-sm font-light text-stone-500 transition-colors hover:text-gold-400">
                  +385 99 123 4567
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="mb-6 text-xs font-medium tracking-[0.2em] uppercase text-stone-300">
              Radno vrijeme
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 flex-shrink-0 text-gold-400/50" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-light text-stone-500">Pon — Pet: 09:00 — 20:00</p>
                  <p className="text-sm font-light text-stone-500">Subota: 09:00 — 15:00</p>
                  <p className="text-sm font-light text-stone-500">Nedjelja: Zatvoreno</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-stone-800/50 pt-8 md:flex-row">
          <p className="text-xs font-light text-stone-700">
            &copy; {currentYear} Andiva. Sva prava pridržana.
          </p>
          <div className="flex items-center gap-2 text-xs font-light text-stone-700">
            <Scissors size={12} className="text-gold-400/30" />
            <span>Obiteljski salon od 1993.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
