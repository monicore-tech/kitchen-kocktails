'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, CreditCard, MapPin, Receipt, ShoppingBag } from 'lucide-react'
import {
  cartSubtotal,
  checkoutLocations,
  pickupWindows,
  readCartFromStorage,
  type CartItem,
  writeCartToStorage,
} from '@/lib/storefront'

const emptyForm = {
  customerName: '',
  email: '',
  phone: '',
  location: 'Dallas',
  fulfillmentType: 'pickup',
  pickupTime: pickupWindows[0],
  specialInstructions: '',
}

export default function CheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState<CartItem[]>([])
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setCart(readCartFromStorage())
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          items: cart.map((item) => ({
            menuItemId: item.menuItemId,
            name: item.name,
            category: item.category,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.error || 'Unable to place order')
      }

      writeCartToStorage([])
      router.push(`/orders/${payload.orderNumber}`)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to place order')
    } finally {
      setLoading(false)
    }
  }

  const subtotal = cartSubtotal(cart)
  const tax = subtotal * 0.0825
  const total = subtotal + tax

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-dark pt-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 text-center">
            <ShoppingBag size={32} className="mx-auto mb-4 text-gold" />
            <h1 className="font-serif text-3xl font-bold text-white">Your cart is empty</h1>
            <p className="mx-auto mt-3 max-w-xl text-white/55">
              Head back to the menu, add a few dishes, and then come here to store the order and get a real order number.
            </p>
            <Link href="/menu" className="btn-gold mt-8">
              <ArrowLeft size={16} />
              Back to menu
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark pt-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_360px] sm:px-6 lg:px-8">
        <div className="glass-card p-8 md:p-10">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="section-label mb-2">
                <Receipt size={14} />
                Checkout
              </p>
              <h1 className="font-serif text-4xl font-bold text-white">Finish your order</h1>
              <p className="mt-2 max-w-2xl text-white/55">
                This checkout stores the full order in the database and creates a recallable order number.
              </p>
            </div>
            <Link href="/menu" className="btn-ghost text-sm">
              <ArrowLeft size={14} />
              Edit cart
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Full name *</label>
                <input
                  value={form.customerName}
                  onChange={(event) => setForm({ ...form, customerName: event.target.value })}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  placeholder="Jordan Rivers"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  placeholder="guest@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Phone *</label>
                <input
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                  placeholder="(555) 000-0000"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Pickup location *</label>
                <select
                  value={form.location}
                  onChange={(event) => setForm({ ...form, location: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                >
                  {checkoutLocations.map((location) => (
                    <option key={location} value={location} className="bg-dark">
                      {location}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">Fulfillment *</label>
                <select
                  value={form.fulfillmentType}
                  onChange={(event) => setForm({ ...form, fulfillmentType: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                >
                  <option value="pickup" className="bg-dark">Pickup</option>
                  <option value="delivery" className="bg-dark">Delivery request</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">
                  {form.fulfillmentType === 'pickup' ? 'Pickup window *' : 'Delivery window *'}
                </label>
                <select
                  value={form.pickupTime}
                  onChange={(event) => setForm({ ...form, pickupTime: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-gold/50 focus:outline-none"
                >
                  {pickupWindows.map((windowLabel) => (
                    <option key={windowLabel} value={windowLabel} className="bg-dark">
                      {windowLabel}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-white/60">
                Special instructions
              </label>
              <textarea
                rows={4}
                value={form.specialInstructions}
                onChange={(event) => setForm({ ...form, specialInstructions: event.target.value })}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                placeholder="Extra sauce, no ice, call on arrival, allergy notes..."
              />
            </div>

            {error && <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}

            <button type="submit" disabled={loading} className="btn-gold w-full justify-center text-base py-4">
              <CreditCard size={18} />
              {loading ? 'Saving order...' : 'Place order'}
            </button>
          </form>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass-card p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="section-label mb-2">
                  <MapPin size={14} />
                  Order Summary
                </p>
                <h2 className="font-serif text-2xl font-bold text-white">Today&apos;s pickup</h2>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/60">{cart.length} dishes</span>
            </div>

            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.menuItemId} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/35">{item.category}</p>
                    </div>
                    <p className="font-semibold text-gold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <p className="mt-2 text-sm text-white/50">
                    {item.quantity} x ${item.price.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-white/10 pt-5 text-sm">
              <div className="mb-2 flex items-center justify-between text-white/60">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="mb-2 flex items-center justify-between text-white/60">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-base font-semibold text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
