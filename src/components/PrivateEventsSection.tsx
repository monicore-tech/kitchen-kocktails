import Image from 'next/image'
import Link from 'next/link'
import { Users, ArrowRight, Sparkles } from 'lucide-react'

export default function PrivateEventsSection() {
  return (
    <section className="py-24 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1400&q=80"
            alt="Private dining"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />

          <div className="relative z-10 p-12 md:p-20 max-w-2xl">
            <div className="section-label mb-3">
              <Sparkles size={14} />
              Private Events
            </div>
            <h2 className="section-title text-white mb-6">
              Host Your Next<br />
              <span className="text-gold">Unforgettable Event</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-8">
              From corporate dinners to birthday celebrations to wedding receptions —
              Kitchen + Kocktails provides a premium private dining experience tailored
              to your vision. Let us handle every detail.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {['Corporate Events', 'Birthday Parties', 'Wedding Receptions', 'Holiday Parties'].map((tag) => (
                <span key={tag} className="text-xs font-medium text-white/60 border border-white/20 px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/catering" className="btn-gold">
                <Users size={16} />
                Plan Your Event
              </Link>
              <Link href="/locations" className="btn-ghost">
                Find a Location
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
