'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Calendar, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { cartCount, readCartFromStorage } from '@/lib/storefront'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/menu#kocktails', label: 'Kocktails' },
  { href: '/catering', label: 'Catering' },
  { href: '/gift-cards', label: 'Gift Cards' },
  { href: '/press', label: 'Press' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [itemsInCart, setItemsInCart] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const syncCart = () => setItemsInCart(cartCount(readCartFromStorage()))

    syncCart()
    window.addEventListener('kk-cart-updated', syncCart)
    return () => window.removeEventListener('kk-cart-updated', syncCart)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
        scrolled
          ? 'bg-dark-800/95 backdrop-blur-md shadow-lg shadow-black/50 border-b border-white/5'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center group-hover:bg-gold/30 transition-colors">
              <span className="text-gold font-serif font-bold text-lg">K</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-serif text-white font-bold text-sm leading-none">Kitchen + Kocktails</p>
              <p className="text-gold text-xs leading-none mt-0.5">by Kevin Kelley</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200 hover:text-gold relative group',
                  pathname === link.href ? 'text-gold' : 'text-white/80'
                )}
              >
                {link.label}
                <span className={cn(
                  'absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300',
                  pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                )} />
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/checkout"
              className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white px-4 py-2 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200"
            >
              <ShoppingBag size={15} />
              Checkout {itemsInCart > 0 ? `(${itemsInCart})` : ''}
            </Link>
            <Link
              href="/reservations"
              className="flex items-center gap-2 text-sm font-semibold bg-gold hover:bg-gold-light text-dark px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg shadow-gold/20"
            >
              <Calendar size={15} />
              Reserve Table
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white hover:text-gold transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-dark-800/98 backdrop-blur-lg border-t border-white/10">
          <div className="px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                  pathname === link.href
                    ? 'bg-gold/20 text-gold'
                    : 'text-white/80 hover:bg-white/5 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <Link
                href="/reservations"
                onClick={() => setMobileOpen(false)}
                className="btn-gold w-full justify-center"
              >
                <Calendar size={16} />
                Reserve Table
              </Link>
              <Link
                href="/checkout"
                onClick={() => setMobileOpen(false)}
                className="btn-ghost w-full justify-center"
              >
                <ShoppingBag size={16} />
                Checkout {itemsInCart > 0 ? `(${itemsInCart})` : ''}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
