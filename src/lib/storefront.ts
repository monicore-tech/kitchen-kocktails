export type MenuItemRecord = {
  id: number
  name: string
  description: string
  price: number | null
  category: string
  tag: string | null
  imageUrl: string | null
  isNew: boolean
  isSignature: boolean
  available: boolean
}

export type CartItem = {
  menuItemId: number
  name: string
  category: string
  price: number
  quantity: number
}

export type OrderRecord = {
  orderNumber: string
  customerName: string
  email: string
  phone: string
  location: string
  fulfillmentType: string
  pickupTime: string
  specialInstructions: string | null
  status: string
  subtotalCents: number
  taxCents: number
  totalCents: number
  createdAt: string
  items: Array<{
    id: number
    menuItemId: number | null
    name: string
    category: string
    unitPriceCents: number
    quantity: number
    lineTotalCents: number
  }>
}

export const checkoutLocations = [
  'Atlanta',
  'Charlotte',
  'Chicago',
  'Dallas',
  'Miami',
  'Philadelphia',
  'Washington D.C.',
]

export const reservationTimes = [
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
]

export const pickupWindows = [
  'ASAP - 20 minutes',
  'Today - 30 minutes',
  'Today - 45 minutes',
  'Today - 1 hour',
  'Tonight - 7:00 PM',
  'Tonight - 7:30 PM',
  'Tonight - 8:00 PM',
  'Tonight - 8:30 PM',
]

export const CART_STORAGE_KEY = 'kk-cart'

export function readCartFromStorage() {
  if (typeof window === 'undefined') return [] as CartItem[]

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeCartToStorage(items: CartItem[]) {
  if (typeof window === 'undefined') return

  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new CustomEvent('kk-cart-updated'))
}

export function cartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}
