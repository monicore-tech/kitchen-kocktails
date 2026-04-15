import Image from 'next/image'
import Link from 'next/link'
import { Flame, ArrowRight } from 'lucide-react'

const pairings = [
  {
    food: 'Lobster & Waffles',
    drink: 'Magical Mimosa Tower',
    foodImg: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80',
    drinkImg: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80',
    tag: 'Brunch Special',
  },
  {
    food: 'Caribbean Jerk Lamb Chops',
    drink: '24K Gold Fashioned',
    foodImg: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
    drinkImg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    tag: 'Premium Pairing',
  },
  {
    food: 'Cajun Crab Cakes',
    drink: 'True Flame Cocktail',
    foodImg: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80',
    drinkImg: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80',
    tag: 'Chef Recommended',
  },
]

export default function PairingsSection() {
  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-3">
            <Flame size={14} />
            Perfect Pairings
          </div>
          <h2 className="section-title text-white">
            Food + Kocktails,<br />
            <span className="text-gold">Made for Each Other</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Our chefs and mixologists work together to craft pairings that elevate every bite and sip.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pairings.map((pair, i) => (
            <div key={i} className="glass-card p-6 hover:border-gold/30 transition-all duration-300">
              <span className="text-xs font-semibold text-gold uppercase tracking-widest">{pair.tag}</span>

              <div className="flex items-center gap-4 mt-4">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <Image src={pair.foodImg} alt={pair.food} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest">Food</p>
                  <p className="text-white font-semibold text-sm">{pair.food}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 my-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-gold text-lg">+</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <Image src={pair.drinkImg} alt={pair.drink} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest">Kocktail</p>
                  <p className="text-white font-semibold text-sm">{pair.drink}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/menu#kocktails" className="btn-gold">
            Explore Kocktails
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
