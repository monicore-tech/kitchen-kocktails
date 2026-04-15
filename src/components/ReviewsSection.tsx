import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Marcus J.',
    location: 'Dallas, TX',
    text: 'Best soul food I\'ve ever had in my life. The Lobster & Waffles alone is worth the trip. K+K is in a class of their own.',
    rating: 5,
    date: 'March 2024',
  },
  {
    name: 'Priya R.',
    location: 'Chicago, IL',
    text: 'The True Flame Cocktail experience was jaw-dropping. Service was impeccable and the lamb chops melted in my mouth. Absolutely stunning.',
    rating: 5,
    date: 'February 2024',
  },
  {
    name: 'Darnell W.',
    location: 'Atlanta, GA',
    text: 'Took my family here for our anniversary dinner. The food, the atmosphere, the service — everything was perfect. We will be back every year.',
    rating: 5,
    date: 'January 2024',
  },
  {
    name: 'Simone T.',
    location: 'Philadelphia, PA',
    text: 'The Trinity Eggrolls and Shrimp & Grits are unreal. I brought 6 friends and we all left obsessed. This is THE spot.',
    rating: 5,
    date: 'April 2024',
  },
]

export default function ReviewsSection() {
  return (
    <section className="py-24 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-3">
            <Star size={14} fill="currentColor" />
            Guest Reviews
          </div>
          <h2 className="section-title text-white">
            What Our Guests<br />
            <span className="text-gold">Are Saying</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="text-gold" fill="currentColor" />
            ))}
            <span className="text-white/60 text-sm ml-2">4.9 / 5 from 2,000+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="glass-card p-6 hover:border-gold/30 transition-all duration-300">
              <Quote size={24} className="text-gold/30 mb-4" />
              <p className="text-white/70 text-sm leading-relaxed mb-6">{review.text}</p>
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} size={12} className="text-gold" fill="currentColor" />
                  ))}
                </div>
                <p className="text-white font-semibold text-sm">{review.name}</p>
                <p className="text-white/40 text-xs">{review.location} · {review.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
