'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Users, CheckCircle, Utensils } from 'lucide-react'

const eventTypes = ['Corporate Dinner', 'Birthday Party', 'Wedding Reception', 'Holiday Party', 'Baby Shower', 'Graduation', 'Networking Event', 'Other']
const cities = ['Atlanta', 'Charlotte', 'Chicago', 'Dallas', 'Miami', 'Philadelphia', 'Washington D.C.', 'Other']

export default function CateringPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-dark pt-20">
      {/* Hero */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1400&q=80"
          alt="Catering"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <div className="section-label justify-center mb-3">
            <Users size={14} />
            Private Events & Catering
          </div>
          <h1 className="section-title text-white mb-3">
            Your Event,<br /><span className="text-gold">Elevated</span>
          </h1>
          <p className="text-white/60 max-w-xl">
            From intimate gatherings to grand celebrations, K+K brings the soul food experience to you.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="bg-dark-800 border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Utensils, title: 'Full-Service Catering', desc: 'On-site chefs and servers' },
              { icon: Users, title: 'Groups of 20–500+', desc: 'Any size event' },
              { icon: CheckCircle, title: 'Custom Menus', desc: 'Tailored to your vision' },
              { icon: Users, title: 'Event Planning', desc: 'End-to-end coordination' },
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <f.icon size={20} className="text-gold" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{f.title}</p>
                  <p className="text-white/40 text-xs">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inquiry Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {submitted ? (
          <div className="glass-card p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-green-400" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-3">Inquiry Received!</h2>
            <p className="text-white/60 mb-8">
              Thank you for your interest! Our events team will contact you within 24–48 hours.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-gold">Submit Another Inquiry</button>
          </div>
        ) : (
          <div className="glass-card p-8 md:p-12">
            <h2 className="font-serif text-2xl font-bold text-white mb-2">Request a Catering Quote</h2>
            <p className="text-white/40 text-sm mb-8">Tell us about your event and we&apos;ll be in touch.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Your Name *</label>
                  <input type="text" required placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm" />
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Email *</label>
                  <input type="email" required placeholder="you@email.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Phone *</label>
                  <input type="tel" required placeholder="(555) 000-0000" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm" />
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">City *</label>
                  <select required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold/50 text-sm appearance-none">
                    <option value="" className="bg-dark">Select city</option>
                    {cities.map((c) => <option key={c} value={c} className="bg-dark">{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Event Type *</label>
                  <select required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold/50 text-sm appearance-none">
                    <option value="" className="bg-dark">Select type</option>
                    {eventTypes.map((et) => <option key={et} value={et} className="bg-dark">{et}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Event Date *</label>
                  <input type="date" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold/50 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Guest Count *</label>
                <input type="number" required min="20" placeholder="Estimated number of guests" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm" />
              </div>

              <div>
                <label className="block text-white/60 text-xs uppercase tracking-widest mb-2">Additional Details</label>
                <textarea rows={4} placeholder="Tell us more about your event..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50 text-sm resize-none" />
              </div>

              <button type="submit" disabled={loading} className="btn-gold w-full justify-center text-base py-4">
                <Users size={18} />
                {loading ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
