import { Star, MapPin, UtensilsCrossed, Award } from 'lucide-react'

const stats = [
  { icon: Star, value: '#1', label: 'Soul Food in America', fill: true },
  { icon: MapPin, value: '8', label: 'Locations Nationwide' },
  { icon: UtensilsCrossed, value: '10+', label: 'Years of Excellence' },
  { icon: Award, value: '50K+', label: 'Happy Guests Monthly' },
]

export default function StatsBar() {
  return (
    <section className="bg-dark-800 border-y border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                <stat.icon size={22} className="text-gold" fill={stat.fill ? 'currentColor' : 'none'} />
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-white/40 text-xs">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
