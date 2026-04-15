import Link from 'next/link'
import { CalendarDays, ClipboardList, MapPin, Receipt, ShoppingBag, Users } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { formatCurrencyFromCents } from '@/lib/commerce'

function formatDate(value: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(value)
}

export default async function AdminPage() {
  const [orders, reservations, orderCount, reservationCount] = await Promise.all([
    prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    prisma.reservation.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    prisma.order.count(),
    prisma.reservation.count(),
  ])

  const revenueCents = orders.reduce((sum, order) => sum + order.totalCents, 0)
  const avgPartySize =
    reservations.length > 0
      ? (reservations.reduce((sum, reservation) => sum + reservation.guests, 0) / reservations.length).toFixed(1)
      : '0.0'

  return (
    <div className="min-h-screen bg-dark pt-24">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-label mb-2">
              <ClipboardList size={14} />
              Admin Dashboard
            </p>
            <h1 className="font-serif text-4xl font-bold text-white">Orders and reservations at a glance</h1>
            <p className="mt-2 max-w-2xl text-white/55">
              This is an internal operations view for the demo app. It reads directly from Prisma and gives you a live snapshot of incoming activity.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/orders" className="btn-outline">
              <Receipt size={16} />
              Order lookup
            </Link>
            <Link href="/menu" className="btn-gold">
              <ShoppingBag size={16} />
              Create test order
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="glass-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10">
              <ShoppingBag size={20} className="text-gold" />
            </div>
            <p className="text-sm text-white/45">Total orders</p>
            <p className="mt-1 font-serif text-4xl font-bold text-white">{orderCount}</p>
          </div>

          <div className="glass-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10">
              <CalendarDays size={20} className="text-gold" />
            </div>
            <p className="text-sm text-white/45">Total reservations</p>
            <p className="mt-1 font-serif text-4xl font-bold text-white">{reservationCount}</p>
          </div>

          <div className="glass-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10">
              <Receipt size={20} className="text-gold" />
            </div>
            <p className="text-sm text-white/45">Recent revenue</p>
            <p className="mt-1 font-serif text-4xl font-bold text-white">{formatCurrencyFromCents(revenueCents)}</p>
            <p className="mt-2 text-xs text-white/35">Based on the 10 most recent orders</p>
          </div>

          <div className="glass-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10">
              <Users size={20} className="text-gold" />
            </div>
            <p className="text-sm text-white/45">Average party size</p>
            <p className="mt-1 font-serif text-4xl font-bold text-white">{avgPartySize}</p>
            <p className="mt-2 text-xs text-white/35">Across the 10 most recent reservations</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="glass-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="section-label mb-2">
                  <Receipt size={14} />
                  Recent Orders
                </p>
                <h2 className="font-serif text-2xl font-bold text-white">Latest checkout activity</h2>
              </div>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-6 text-sm text-white/45">
                No orders yet. Place one through the menu and it will appear here.
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-serif text-2xl font-bold text-white">{order.orderNumber}</p>
                          <span className="rounded-full bg-gold/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold">
                            {order.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-white/60">
                          {order.customerName} - {order.email} - {order.phone}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-white/45">
                          <span className="inline-flex items-center gap-2">
                            <MapPin size={14} />
                            {order.location}
                          </span>
                          <span>{order.fulfillmentType}</span>
                          <span>{order.pickupTime}</span>
                          <span>{formatDate(order.createdAt)}</span>
                        </div>
                      </div>

                      <div className="text-left lg:text-right">
                        <p className="text-sm text-white/45">Total</p>
                        <p className="font-serif text-3xl font-bold text-gold">{formatCurrencyFromCents(order.totalCents)}</p>
                        <Link
                          href={`/orders/${order.orderNumber}`}
                          className="mt-3 inline-flex text-sm text-white/60 underline-offset-4 transition-colors hover:text-gold hover:underline"
                        >
                          Open order details
                        </Link>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-4">
                      <p className="mb-2 text-xs uppercase tracking-[0.18em] text-white/35">Items</p>
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item) => (
                          <span key={item.id} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-white/70">
                            {item.quantity} x {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="glass-card p-6">
            <div className="mb-6">
              <p className="section-label mb-2">
                <CalendarDays size={14} />
                Recent Reservations
              </p>
              <h2 className="font-serif text-2xl font-bold text-white">Latest table requests</h2>
            </div>

            {reservations.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-6 text-sm text-white/45">
                No reservations yet. Submit one from the reservations page and it will appear here.
              </div>
            ) : (
              <div className="space-y-4">
                {reservations.map((reservation) => (
                  <div key={reservation.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-serif text-xl font-bold text-white">{reservation.confirmationCode}</p>
                        <p className="mt-2 text-sm text-white/60">
                          {reservation.firstName} {reservation.lastName}
                        </p>
                        <p className="mt-1 text-sm text-white/45">{reservation.email}</p>
                      </div>
                      <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-green-300">
                        {reservation.status}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2 text-sm text-white/50">
                      <p>{reservation.location}</p>
                      <p>{reservation.date} at {reservation.time}</p>
                      <p>{reservation.guests} guests{reservation.occasion ? ` - ${reservation.occasion}` : ''}</p>
                      <p>{formatDate(reservation.createdAt)}</p>
                    </div>

                    {reservation.notes && (
                      <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/60">
                        {reservation.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
