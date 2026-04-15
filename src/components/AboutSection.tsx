import Image from 'next/image'
import Link from 'next/link'
import { Award, ArrowRight } from 'lucide-react'

export default function AboutSection() {
  return (
    <section className="py-24 bg-dark-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="relative">
            <div className="relative h-[500px] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Restaurant interior"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-dark-700 border border-white/10 rounded-2xl p-5 shadow-2xl max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <Award size={20} className="text-gold" />
                <span className="text-gold text-xs font-semibold uppercase tracking-widest">Award</span>
              </div>
              <p className="text-white font-serif text-lg font-bold leading-tight">America&apos;s #1 Soul Food Restaurant</p>
              <p className="text-white/40 text-xs mt-1">2020 – 2024</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="section-label mb-3">
              <Award size={14} />
              Our Story
            </div>
            <h2 className="section-title text-white mb-6">
              Born in the South,<br />
              <span className="text-gold">Bred for Everyone</span>
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Kitchen + Kocktails by Kevin Kelley began as a love letter to Southern cooking — the kind of food
                that brings families together, sparks conversation, and lingers in memory long after the last bite.
              </p>
              <p>
                Founded by Kevin Kelley, a visionary restaurateur with roots in Louisiana, K+K has grown from a
                single location in Dallas to eight vibrant restaurants across America, each one committed to the
                same standard of soulful, elevated cuisine.
              </p>
              <p>
                We&apos;re not just a restaurant. We&apos;re an experience — where Southern comfort meets culinary artistry,
                and where every guest leaves feeling like family.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 my-8">
              {[
                { value: '10+', label: 'Years' },
                { value: '8', label: 'Locations' },
                { value: '500K+', label: 'Guests Served' },
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="font-serif text-2xl font-bold text-gold">{stat.value}</p>
                  <p className="text-white/40 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link href="/reservations" className="btn-gold">
              Reserve Your Table
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
