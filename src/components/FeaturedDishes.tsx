import Link from 'next/link'
import Image from 'next/image'
import { Star, ArrowRight, Flame } from 'lucide-react'

const dishes = [
  {
    name: 'Appetizer Trio',
    description: '3 lamb chops, 2 Dream Eggs, 1 Cajun Crab Cake',
    price: '$45',
    badge: "Chef's Signature",
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    tag: 'Most Popular',
  },
  {
    name: 'Lobster & Waffles',
    description: 'Sweet, savory, and dripping with luxury',
    price: '$42',
    badge: 'Fan Favorite',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    tag: 'Signature',
  },
  {
    name: 'True Flame Cocktail',
    description: 'A fiery tableside experience with premium spirits',
    price: '$22',
    badge: 'Tableside',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80',
    tag: 'Must Try',
  },
  {
    name: 'Caribbean Jerk Lamb Chops',
    description: 'Perfectly seasoned jerk lamb chops, island-inspired',
    price: '$48',
    badge: 'Signature',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    tag: 'Chef Special',
  },
]

export default function FeaturedDishes() {
  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="section-label mb-3">
              <Flame size={14} />
              Fan Favorites
            </div>
            <h2 className="section-title text-white">
              Dishes Worth<br />
              <span className="text-gold">Talking About</span>
            </h2>
          </div>
          <Link href="/menu" className="btn-outline self-start md:self-auto">
            View Full Menu
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                  <span className="bg-gold text-dark text-xs font-bold px-2.5 py-1 rounded-full">
                    {dish.tag}
                  </span>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={10} className="text-gold" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-white font-semibold text-lg leading-tight">{dish.name}</p>
                  <p className="text-white/60 text-xs mt-0.5">{dish.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between px-1">
                <div>
                  <span className="text-xs text-white/40 uppercase tracking-widest">{dish.badge}</span>
                </div>
                <span className="text-gold font-bold text-lg">{dish.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
