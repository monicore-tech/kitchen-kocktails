import { Newspaper } from 'lucide-react'

const pressItems = [
  { outlet: 'The New York Times', quote: 'A culinary experience unlike any other — soul food elevated to an art form.' },
  { outlet: 'Food & Wine', quote: 'Kevin Kelley has built an empire on the foundation of authentic Southern cooking.' },
  { outlet: 'Bon Appétit', quote: 'Kitchen + Kocktails is setting the standard for upscale soul food nationwide.' },
  { outlet: 'Eater', quote: 'One of America\'s most exciting restaurant chains — every dish tells a story.' },
]

export default function PressSection() {
  return (
    <section className="py-24 bg-dark-800 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-label justify-center mb-3">
            <Newspaper size={14} />
            Press
          </div>
          <h2 className="font-serif text-3xl font-bold text-white">As Seen In</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pressItems.map((item, i) => (
            <div key={i} className="glass-card p-6 text-center hover:border-gold/30 transition-all duration-300">
              <p className="text-gold font-serif text-lg font-bold mb-3">{item.outlet}</p>
              <p className="text-white/50 text-sm leading-relaxed italic">&ldquo;{item.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
