'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star, Calendar, ShoppingBag } from 'lucide-react'

const slides = [
  {
    id: 1,
    tag: "Try one of K+K's Favorites",
    title: 'Appetizer Trio',
    subtitle: 'Three perfectly seasoned jerk lamb chops served with two dream eggs topped with blackened shrimp, accompanied by a golden crab cake',
    badge: "Chef's Signature",
    bg: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80',
  },
  {
    id: 2,
    tag: "Try one of K+K's Favorites",
    title: 'True Flame Cocktail',
    subtitle: 'A fiery tableside experience — watch the magic unfold right at your table',
    badge: 'Tableside Experience',
    bg: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1920&q=80',
  },
  {
    id: 3,
    tag: "K+K Fan Favorite",
    title: 'Lobster & Waffles',
    subtitle: 'Sweet, savory, and dripping with luxury — brunch will never be the same again',
    badge: 'Chef Special',
    bg: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1920&q=80',
  },
  {
    id: 4,
    tag: "Signature Experience",
    title: 'Surf + Turf',
    subtitle: 'Indulgent lobster meets perfectly seared steak — the ultimate K+K dining experience',
    badge: "Chef's Signature",
    bg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1920&q=80',
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlaying, next])

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].bg}
            alt={slides[current].title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full pb-24 px-6 sm:px-12 lg:px-20 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl"
          >
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                {slides[current].tag}
              </span>
            </div>

            {/* Badge */}
            <span className="inline-flex items-center gap-1.5 bg-gold/20 border border-gold/40 text-gold text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <Star size={10} fill="currentColor" />
              {slides[current].badge}
            </span>

            {/* Title */}
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
              {slides[current].title}
            </h1>

            {/* Subtitle */}
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              {slides[current].subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link href="/reservations" className="btn-gold text-base px-8 py-4">
                <Calendar size={18} />
                Make a Reservation
              </Link>
              <Link href="/menu" className="btn-ghost text-base px-8 py-4">
                <ShoppingBag size={18} />
                View Full Menu
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 right-8 z-10 flex items-center gap-3">
        <button
          onClick={() => { prev(); setIsAutoPlaying(false) }}
          className="w-10 h-10 rounded-full border border-white/30 hover:border-gold hover:text-gold text-white/70 flex items-center justify-center transition-all duration-200"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); setIsAutoPlaying(false) }}
              className={`transition-all duration-300 rounded-full ${i === current ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-white/30 hover:bg-white/60'}`}
            />
          ))}
        </div>

        <button
          onClick={() => { next(); setIsAutoPlaying(false) }}
          className="w-10 h-10 rounded-full border border-white/30 hover:border-gold hover:text-gold text-white/70 flex items-center justify-center transition-all duration-200"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  )
}
