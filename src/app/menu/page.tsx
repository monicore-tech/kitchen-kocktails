'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Flame, Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  cartCount,
  cartSubtotal,
  type CartItem,
  type MenuItemRecord,
  readCartFromStorage,
  writeCartToStorage,
} from '@/lib/storefront'

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItemRecord[]>([])
  const [activeCategory, setActiveCategory] = useState('appetizers')
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadMenu() {
      try {
        const response = await fetch('/api/menu')
        if (!response.ok) {
          throw new Error('Unable to load the menu right now.')
        }

        const items = (await response.json()) as MenuItemRecord[]
        if (!active) return

        setMenuItems(items)
        if (items.length > 0) {
          setActiveCategory(items[0].category)
        }
      } catch (loadError) {
        if (!active) return
        setError(loadError instanceof Error ? loadError.message : 'Unable to load the menu right now.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadMenu()
    setCart(readCartFromStorage())

    return () => {
      active = false
    }
  }, [])

  function syncCart(nextCart: CartItem[]) {
    setCart(nextCart)
    writeCartToStorage(nextCart)
  }

  function addToCart(item: MenuItemRecord) {
    if (item.price == null) return

    const existing = cart.find((cartItem) => cartItem.menuItemId === item.id)
    if (existing) {
      syncCart(
        cart.map((cartItem) =>
          cartItem.menuItemId === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      )
      return
    }

    syncCart([
      ...cart,
      {
        menuItemId: item.id,
        name: item.name,
        category: item.category,
        price: item.price,
        quantity: 1,
      },
    ])
  }

  function updateQuantity(menuItemId: number, delta: number) {
    const nextCart = cart
      .map((item) =>
        item.menuItemId === menuItemId
          ? { ...item, quantity: item.quantity + delta }
          : item
      )
      .filter((item) => item.quantity > 0)

    syncCart(nextCart)
  }

  const categories = Array.from(
    new Set(menuItems.map((item) => item.category))
  ).map((category) => ({
    id: category,
    label: category.charAt(0).toUpperCase() + category.slice(1),
  }))

  const filtered = menuItems.filter((item) => item.category === activeCategory)
  const subtotal = cartSubtotal(cart)

  return (
    <div className="min-h-screen bg-dark pt-20">
      <div className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80"
          alt="Menu"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <div className="section-label justify-center mb-3">
            <Flame size={14} />
            Our Menu
          </div>
          <h1 className="section-title text-white">
            Southern Soul, <span className="text-gold">Ready To Order</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
            Build a real to-go order, head to checkout, and save an order number you can look up later.
          </p>
        </div>
      </div>

      <div className="sticky top-16 z-30 border-b border-white/5 bg-dark-800/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all duration-200',
                  activeCategory === category.id
                    ? 'bg-gold text-dark'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                )}
              >
                {category.label}
              </button>
            ))}
          </div>

          <Link href="/checkout" className="btn-gold shrink-0 text-sm">
            <ShoppingBag size={16} />
            Checkout ({cartCount(cart)})
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_360px] sm:px-6 lg:px-8">
        <div>
          {loading ? (
            <div className="glass-card p-8 text-white/60">Loading menu...</div>
          ) : error ? (
            <div className="glass-card p-8 text-red-300">{error}</div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filtered.map((item) => {
                const quantity = cart.find((cartItem) => cartItem.menuItemId === item.id)?.quantity ?? 0

                return (
                  <div key={item.id} className="glass-card p-6 transition-all duration-300 hover:border-gold/30">
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          {item.isSignature && (
                            <span className="rounded-full border border-gold/30 bg-gold/20 px-2 py-0.5 text-xs text-gold">
                              Signature
                            </span>
                          )}
                          {item.isNew && (
                            <span className="rounded-full border border-green-500/30 bg-green-500/20 px-2 py-0.5 text-xs text-green-300">
                              New
                            </span>
                          )}
                          {item.tag && !item.isSignature && (
                            <span className="rounded-full border border-crimson/30 bg-crimson/20 px-2 py-0.5 text-xs text-red-200">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <h3 className="font-serif text-xl font-bold text-white">{item.name}</h3>
                      </div>
                      <span className="text-lg font-bold text-gold">${item.price?.toFixed(2)}</span>
                    </div>

                    <p className="mb-5 text-sm leading-relaxed text-white/55">{item.description}</p>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/35">
                        <Sparkles size={12} />
                        {item.category}
                      </span>

                      {quantity > 0 ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold hover:text-gold"
                            aria-label={`Remove one ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="min-w-8 text-center text-sm font-semibold text-white">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold transition-colors hover:bg-gold/20"
                            aria-label={`Add one ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button onClick={() => addToCart(item)} className="btn-outline text-sm">
                          <Plus size={14} />
                          Add to cart
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass-card p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="section-label mb-2">
                  <ShoppingBag size={14} />
                  Current Order
                </p>
                <h2 className="font-serif text-2xl font-bold text-white">Cart Summary</h2>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/60">
                {cartCount(cart)} items
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-5 text-sm text-white/45">
                Add a few dishes and your live order summary will appear here.
              </div>
            ) : (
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

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.menuItemId, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-gold hover:text-gold"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="min-w-8 text-center text-sm text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.menuItemId, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-gold hover:text-gold"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm text-white/50">${item.price.toFixed(2)} each</span>
                    </div>
                  </div>
                ))}

                <div className="border-t border-white/10 pt-4 text-sm">
                  <div className="mb-2 flex items-center justify-between text-white/60">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="mb-4 flex items-center justify-between text-white/60">
                    <span>Estimated tax</span>
                    <span>${(subtotal * 0.0825).toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-semibold text-white">
                    <span>Total</span>
                    <span>${(subtotal * 1.0825).toFixed(2)}</span>
                  </div>
                </div>

                <Link href="/checkout" className="btn-gold w-full justify-center">
                  <ShoppingBag size={16} />
                  Continue to checkout
                </Link>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-3xl border border-gold/20 bg-gold/10 p-6">
            <p className="section-label mb-2 text-gold">
              <Calendar size={14} />
              Dining In?
            </p>
            <h3 className="font-serif text-2xl font-bold text-white">Reserve a table instead</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">
              The reservation flow now stores real booking requests and returns a confirmation code you can keep.
            </p>
            <Link href="/reservations" className="btn-outline mt-5">
              Make a reservation
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
