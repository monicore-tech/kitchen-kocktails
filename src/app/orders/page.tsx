'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, ShoppingBag } from 'lucide-react'

export default function OrdersPage() {
  const router = useRouter()
  const [orderNumber, setOrderNumber] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!orderNumber.trim()) return
    router.push(`/orders/${orderNumber.trim().toUpperCase()}`)
  }

  return (
    <div className="min-h-screen bg-dark pt-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-10 text-center">
          <ShoppingBag size={32} className="mx-auto mb-4 text-gold" />
          <p className="section-label justify-center mb-2">Order Lookup</p>
          <h1 className="font-serif text-4xl font-bold text-white">Find an existing order</h1>
          <p className="mx-auto mt-3 max-w-xl text-white/55">
            Enter the order number from checkout and we&apos;ll load the saved order details.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-xl">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={orderNumber}
                onChange={(event) => setOrderNumber(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm uppercase tracking-[0.18em] text-white placeholder-white/20 focus:border-gold/50 focus:outline-none"
                placeholder="KK-ABC123XYZ"
              />
              <button type="submit" className="btn-gold justify-center sm:min-w-[180px]">
                <Search size={16} />
                Find order
              </button>
            </div>
          </form>

          <Link href="/menu" className="btn-ghost mt-6">
            Start a new order
          </Link>
        </div>
      </div>
    </div>
  )
}
