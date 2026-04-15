import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { OrderItem } from '@prisma/client'
import { Clock3, MapPin, Receipt, ShoppingBag } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { formatCurrencyFromCents } from '@/lib/commerce'

export default async function OrderDetailPage({
  params,
}: {
  params: { orderNumber: string }
}) {
  const order = await prisma.order.findUnique({
    where: { orderNumber: params.orderNumber },
    include: { items: true },
  })

  if (!order) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-dark pt-24">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="glass-card overflow-hidden">
          <div className="border-b border-white/10 bg-white/[0.03] p-8">
            <p className="section-label mb-2">
              <Receipt size={14} />
              Order confirmed
            </p>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="font-serif text-4xl font-bold text-white">{order.orderNumber}</h1>
                <p className="mt-2 text-white/55">
                  Saved for {order.customerName}. Keep this order number if you want to pull the order details back up later.
                </p>
              </div>
              <div className="rounded-2xl border border-gold/20 bg-gold/10 px-5 py-4 text-sm text-white/70">
                <p>Status</p>
                <p className="mt-1 text-lg font-semibold capitalize text-gold">{order.status}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center gap-2 text-white/40">
                    <MapPin size={14} />
                    Pickup
                  </div>
                  <p className="font-medium text-white">{order.location}</p>
                  <p className="mt-1 text-sm capitalize text-white/50">{order.fulfillmentType}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center gap-2 text-white/40">
                    <Clock3 size={14} />
                    Window
                  </div>
                  <p className="font-medium text-white">{order.pickupTime}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center gap-2 text-white/40">
                    <ShoppingBag size={14} />
                    Contact
                  </div>
                  <p className="font-medium text-white">{order.email}</p>
                  <p className="mt-1 text-sm text-white/50">{order.phone}</p>
                </div>
              </div>

              {order.specialInstructions && (
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/40">Special instructions</p>
                  <p className="text-white/65">{order.specialInstructions}</p>
                </div>
              )}

              <div className="mt-6 space-y-4">
                {order.items.map((item: OrderItem) => (
                  <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-serif text-xl font-bold text-white">{item.name}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/35">{item.category}</p>
                        <p className="mt-3 text-sm text-white/50">
                          {item.quantity} x {formatCurrencyFromCents(item.unitPriceCents)}
                        </p>
                      </div>
                      <p className="text-lg font-semibold text-gold">
                        {formatCurrencyFromCents(item.lineTotalCents)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <h2 className="font-serif text-2xl font-bold text-white">Receipt</h2>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between text-white/60">
                    <span>Subtotal</span>
                    <span>{formatCurrencyFromCents(order.subtotalCents)}</span>
                  </div>
                  <div className="flex items-center justify-between text-white/60">
                    <span>Tax</span>
                    <span>{formatCurrencyFromCents(order.taxCents)}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base font-semibold text-white">
                    <span>Total</span>
                    <span>{formatCurrencyFromCents(order.totalCents)}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Link href="/orders" className="btn-outline w-full justify-center">
                    Look up another order
                  </Link>
                  <Link href="/menu" className="btn-gold w-full justify-center">
                    Start a new order
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}
