'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Calendar, CheckCircle, Users } from 'lucide-react'
import { checkoutLocations, reservationTimes } from '@/lib/storefront'

const occasions = [
  'Birthday',
  'Anniversary',
  'Business Dinner',
  'Date Night',
  'Family Gathering',
  'Wedding',
  'Other',
]

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  location: '',
  date: '',
  time: '',
  guests: '2',
  occasion: '',
  notes: '',
}

type ReservationResult = {
  confirmationCode: string
  firstName: string
  location: string
  date: string
  time: string
  guests: number
}

export default function ReservationsClientPage({
  initialLocation,
}: {
  initialLocation?: string
}) {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState<ReservationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (initialLocation && checkoutLocations.includes(initialLocation)) {
      setForm((current) => ({ ...current, location: initialLocation }))
    }
  }, [initialLocation])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          guests: Number(form.guests),
        }),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to save reservation')
      }

      setSubmitted(payload)
      setForm(emptyForm)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to save reservation')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark pt-20">
      <div className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80"
          alt="Reservations"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <div className="section-label justify-center mb-3">
            <Calendar size={14} />
            Reservations
          </div>
          <h1 className="section-title text-white">
            Reserve Your <span className="text-gold">Table</span>
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        {submitted ? (
          <div className="glass-card p-12 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
              <CheckCircle size={32} className="text-green-400" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-3">Reservation saved</h2>
            <p className="text-white/60">
              We stored your reservation request for {submitted.firstName}. Keep this confirmation code handy.
            </p>

            <div className="mx-auto mt-8 max-w-md rounded-3xl border border-gold/20 bg-gold/10 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-gold/80">Confirmation code</p>
              <p className="mt-2 font-serif text-3xl font-bold text-white">{submitted.confirmationCode}</p>
              <div className="mt-5 space-y-2 text-sm text-white/65">
                <p>{submitted.location}</p>
                <p>{submitted.date} at {submitted.time}</p>
                <p>{submitted.guests} guests</p>
              </div>
            </div>

            <button onClick={() => setSubmitted(null)} className="btn-gold mt-8">
              Make another reservation
            </button>
          </div>
        ) : (
          <div className="glass-card p-8 md:p-12">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10">
                <Users size={20} className="text-gold" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-white">Join us for dinner</h2>
                <p className="text-sm text-white/40">This form now writes a real reservation request to the database.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">First name *</label>
                  <input
                    value={form.firstName}
                    onChange={(event) => setForm({ ...form, firstName: event.target.value })}
                    required
                    placeholder="Jordan"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Last name *</label>
                  <input
                    value={form.lastName}
                    onChange={(event) => setForm({ ...form, lastName: event.target.value })}
                    required
                    placeholder="Rivers"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    required
                    placeholder="guest@email.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Phone *</label>
                  <input
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    required
                    placeholder="(555) 000-0000"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Location *</label>
                <select
                  value={form.location}
                  onChange={(event) => setForm({ ...form, location: event.target.value })}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                >
                  <option value="" className="bg-dark">Select a location</option>
                  {checkoutLocations.map((location) => (
                    <option key={location} value={location} className="bg-dark">
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Date *</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(event) => setForm({ ...form, date: event.target.value })}
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Time *</label>
                  <select
                    value={form.time}
                    onChange={(event) => setForm({ ...form, time: event.target.value })}
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                  >
                    <option value="" className="bg-dark">Select time</option>
                    {reservationTimes.map((time) => (
                      <option key={time} value={time} className="bg-dark">
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Guests *</label>
                  <select
                    value={form.guests}
                    onChange={(event) => setForm({ ...form, guests: event.target.value })}
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                  >
                    {Array.from({ length: 12 }, (_, index) => index + 1).map((count) => (
                      <option key={count} value={count} className="bg-dark">
                        {count} {count === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Occasion</label>
                <select
                  value={form.occasion}
                  onChange={(event) => setForm({ ...form, occasion: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                >
                  <option value="" className="bg-dark">Select occasion (optional)</option>
                  {occasions.map((occasion) => (
                    <option key={occasion} value={occasion} className="bg-dark">
                      {occasion}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Special requests</label>
                <textarea
                  rows={4}
                  value={form.notes}
                  onChange={(event) => setForm({ ...form, notes: event.target.value })}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  placeholder="Dietary restrictions, seating preferences, or celebration notes..."
                />
              </div>

              {error && <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}

              <button type="submit" disabled={loading} className="btn-gold w-full justify-center py-4 text-base">
                <Calendar size={18} />
                {loading ? 'Saving reservation...' : 'Confirm reservation'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
