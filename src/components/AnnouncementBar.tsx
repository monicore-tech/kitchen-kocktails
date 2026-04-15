'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import Link from 'next/link'

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="bg-gradient-to-r from-crimson-dark via-crimson to-crimson-dark text-white text-sm py-2.5 px-4 flex items-center justify-center gap-3 relative z-50">
      <span className="text-lg">🎉</span>
      <p className="font-medium text-center">
        Mother&apos;s Day is coming — Don&apos;t Wait!{' '}
        <Link href="/reservations" className="underline underline-offset-2 hover:text-gold transition-colors font-semibold">
          Book Now
        </Link>
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-gold transition-colors"
        aria-label="Close"
      >
        <X size={16} />
      </button>
    </div>
  )
}
