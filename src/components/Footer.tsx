import Link from 'next/link'
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react'

const footerLinks = {
  quickLinks: [
    { href: '/menu', label: 'Menu' },
    { href: '/locations', label: 'Locations' },
    { href: '/reservations', label: 'Reservations' },
    { href: '/admin', label: 'Admin' },
    { href: '/catering', label: 'Catering' },
    { href: '/gift-cards', label: 'Gift Cards' },
    { href: '/press', label: 'Press' },
  ],
  info: [
    { href: '/about', label: 'About Us' },
    { href: '/careers', label: 'Careers' },
    { href: '/faq', label: 'FAQs' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/contact', label: 'Contact Us' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/20">
                <span className="font-serif text-xl font-bold text-gold">K</span>
              </div>
              <div>
                <p className="font-serif font-bold leading-none text-white">Kitchen + Kocktails</p>
                <p className="mt-1 text-sm leading-none text-gold">by Kevin Kelley</p>
              </div>
            </div>

            <p className="mb-6 text-sm leading-relaxed text-white/50">
              America&apos;s #1 soul food destination. Southern comfort elevated - 8 locations nationwide.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/kitchenkocktailsusa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/50 transition-all duration-200 hover:bg-gold/20 hover:text-gold"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com/kitchenkocktailsusa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/50 transition-all duration-200 hover:bg-gold/20 hover:text-gold"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://twitter.com/kitchenkocktails"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/50 transition-all duration-200 hover:bg-gold/20 hover:text-gold"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-widest text-white">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 transition-colors duration-200 hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-widest text-white">Info</h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 transition-colors duration-200 hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-widest text-white">Dallas Flagship</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                <span className="text-sm text-white/50">1933 Elm St, Dallas, TX 75201</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-gold" />
                <a href="tel:4694725445" className="text-sm text-white/50 transition-colors hover:text-gold">
                  (469) 472-5445
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="shrink-0 text-gold" />
                <a
                  href="mailto:hello@kitchenkocktailsusa.com"
                  className="text-sm text-white/50 transition-colors hover:text-gold"
                >
                  hello@kitchenkocktailsusa.com
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold">Hours</p>
              <p className="text-xs text-white/50">Mon-Thu: 11AM-10PM</p>
              <p className="text-xs text-white/50">Fri: 11AM-11PM</p>
              <p className="text-xs text-white/50">Sat-Sun: 10AM-11PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-white/30">
            (c) {new Date().getFullYear()} Kitchen + Kocktails by Kevin Kelley. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['FAQs', 'Careers', 'Privacy Policy'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(' ', '-')}`}
                className="text-xs text-white/30 transition-colors hover:text-white/60"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
