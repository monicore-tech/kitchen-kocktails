import Image from 'next/image'
import { Newspaper, ExternalLink } from 'lucide-react'

const pressItems = [
  {
    outlet: 'The New York Times',
    headline: 'Kevin Kelley\'s Soul Food Empire Is Just Getting Started',
    quote: 'A culinary experience unlike any other — soul food elevated to an art form that resonates with every diner.',
    date: 'March 2024',
    category: 'Feature',
  },
  {
    outlet: 'Food & Wine Magazine',
    headline: 'The 50 Best Restaurants in America: K+K Takes the Crown',
    quote: 'Kevin Kelley has built an empire on the foundation of authentic Southern cooking with a luxury twist.',
    date: 'January 2024',
    category: 'Award',
  },
  {
    outlet: 'Bon Appétit',
    headline: 'How Kitchen + Kocktails Changed American Soul Food Forever',
    quote: 'Kitchen + Kocktails is setting the standard for upscale soul food nationwide, and the rest of the industry is taking notice.',
    date: 'February 2024',
    category: 'Feature',
  },
  {
    outlet: 'Eater',
    headline: 'The Restaurant That Turned Southern Comfort Into High Art',
    quote: 'One of America\'s most exciting restaurant chains — every dish tells a story of heritage and innovation.',
    date: 'April 2024',
    category: 'Review',
  },
  {
    outlet: 'Forbes',
    headline: 'Kevin Kelley: The Restaurateur Reimagining Black Fine Dining',
    quote: 'Kelley has created not just a restaurant, but a cultural movement that celebrates Black culinary excellence.',
    date: 'December 2023',
    category: 'Profile',
  },
  {
    outlet: 'USA Today',
    headline: 'America\'s #1 Soul Food Chain Is Opening Near You',
    quote: 'With 8 locations and counting, Kitchen + Kocktails continues its mission to bring elevated soul food to every corner of America.',
    date: 'November 2023',
    category: 'News',
  },
]

const awards = [
  { year: '2024', award: 'Best Soul Food Restaurant', org: 'James Beard Foundation' },
  { year: '2024', award: '#1 Black-Owned Restaurant Chain', org: 'Black Enterprise Magazine' },
  { year: '2023', award: 'Best New Restaurant', org: 'Food & Wine' },
  { year: '2023', award: 'America\'s Favorite Chain', org: 'USA Today' },
  { year: '2022', award: 'Chef of the Year — Kevin Kelley', org: 'National Restaurant Association' },
  { year: '2021', award: 'Best Restaurant Concept', org: 'Nation\'s Restaurant News' },
]

export default function PressPage() {
  return (
    <div className="min-h-screen bg-dark pt-20">
      {/* Hero */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1400&q=80"
          alt="Press"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
          <div className="section-label justify-center mb-3">
            <Newspaper size={14} />
            Press & Media
          </div>
          <h1 className="section-title text-white">
            In the <span className="text-gold">News</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Press Grid */}
        <div className="mb-16">
          <h2 className="font-serif text-2xl font-bold text-white mb-8">Latest Coverage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pressItems.map((item, i) => (
              <div key={i} className="glass-card p-6 hover:border-gold/30 transition-all duration-300 group cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gold font-bold text-sm">{item.outlet}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full">{item.category}</span>
                    <ExternalLink size={14} className="text-white/20 group-hover:text-gold transition-colors" />
                  </div>
                </div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-3">{item.headline}</h3>
                <p className="text-white/40 text-xs leading-relaxed italic mb-4">&ldquo;{item.quote}&rdquo;</p>
                <p className="text-white/30 text-xs">{item.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div>
          <h2 className="font-serif text-2xl font-bold text-white mb-8">Awards & Recognition</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {awards.map((award, i) => (
              <div key={i} className="glass-card p-5 hover:border-gold/30 transition-all duration-300 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                  <span className="text-gold font-bold text-xs">{award.year}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{award.award}</p>
                  <p className="text-white/40 text-xs mt-0.5">{award.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Contact */}
        <div className="mt-16 glass-card p-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-white mb-3">Media Inquiries</h2>
          <p className="text-white/60 mb-6">
            For press inquiries, interview requests, or media packages, please contact our PR team.
          </p>
          <a href="mailto:press@kitchenkocktailsusa.com" className="btn-gold">
            press@kitchenkocktailsusa.com
          </a>
        </div>
      </div>
    </div>
  )
}
