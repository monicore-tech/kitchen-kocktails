'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Gift, CheckCircle, CreditCard } from 'lucide-react'

const amounts = [25, 50, 75, 100, 150, 200]

export default function GiftCardsPage() {
  const [selected, setSelected] = useState(50)
  const [custom, setCustom] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const finalAmount = custom ? parseInt(custom) : selected

  return (
    <div className="min-h-screen bg-dark pt-20">
      {/* Hero */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&q=80"
          alt="Gift Cards"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
          <div className="section-label justify-center mb-3">
            <Gift size={14} />
            Gift Cards
          </div>
          <h1 className="section-title text-white">
            Give the Gift of <span className="text-gold">Soul</span>
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {submitted ? (
          <div className="glass-card p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-green-400" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-3">Gift Card Sent!</h2>
            <p className="text-white/60 mb-8">
              Your ${finalAmount} Kitchen + Kocktails gift card has been processed and will arrive shortly.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-gold">Send Another Gift Card</button>
          </div>
        ) : (
          <div className="glass-card p-8 md:p-12">
            {/* Card Preview */}
            <div className="relative h-44 rounded-2xl overflow-hidden mb-8 bg-gradient-to-br from-gold-dark via-gold to-gold-light flex items-center justify-center">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-dark/30 border border-dark/40 flex items-center justify-center mx-auto mb-2">
                  <span className="text-dark font-serif font-bold text-2xl">K</span>
                </div>
                <p className="font-serif text-dark font-bold text-lg">Kitchen + Kocktails</p>
                <p className="text-dark/70 text-sm">Gift Card</p>
                {finalAmount && <p className="font-serif text-dark font-bold text-3xl mt-2">${finalAmount}</p>}
              </div>
            </div>

            <h2 className="font-serif text-2xl font-bold text-white mb-6">Choose Amount</h2>

            {/* Amount selector */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => { setSelected(amount); setCustom('') }}
                  className={`py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    selected === amount && !custom
                      ? 'bg-gold text-dark'
                      : 'bg-white/5 border border-white/10 text-white hover:border-gold/40'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>

            <div className="mb-8">
              <input
                type="number"
                placeholder="Custom amount ($)"
                value={custom}
                onChange={(e) => { setCustom(e.target.value); setSelected(0) }}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm"
              />
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Recipient Name *</label>
                  <input type="text" required placeholder="Their name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm" />
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Recipient Email *</label>
                  <input type="email" required placeholder="their@email.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Personal Message</label>
                <textarea rows={3} placeholder="Write a personal message..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm resize-none" />
              </div>

              <div>
                <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Your Name *</label>
                <input type="text" required placeholder="Your name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm" />
              </div>

              <button type="submit" className="btn-gold w-full justify-center text-base py-4">
                <CreditCard size={18} />
                Purchase ${finalAmount || 0} Gift Card
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
