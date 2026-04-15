import { z } from 'zod'

export const reservationSchema = z.object({
  firstName: z.string().trim().min(2, 'First name is required'),
  lastName: z.string().trim().min(2, 'Last name is required'),
  email: z.string().trim().email('A valid email is required'),
  phone: z.string().trim().min(7, 'A valid phone number is required'),
  location: z.string().trim().min(2, 'Location is required'),
  date: z.string().trim().min(1, 'Date is required'),
  time: z.string().trim().min(1, 'Time is required'),
  guests: z.coerce.number().int().min(1).max(20),
  occasion: z.string().trim().optional().transform((value) => value || undefined),
  notes: z.string().trim().optional().transform((value) => value || undefined),
})

export const orderItemSchema = z.object({
  menuItemId: z.number().int().positive().optional(),
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  price: z.coerce.number().positive(),
  quantity: z.coerce.number().int().min(1).max(20),
})

export const orderSchema = z.object({
  customerName: z.string().trim().min(2, 'Customer name is required'),
  email: z.string().trim().email('A valid email is required'),
  phone: z.string().trim().min(7, 'A valid phone number is required'),
  location: z.string().trim().min(2, 'Pickup location is required'),
  fulfillmentType: z.enum(['pickup', 'delivery']),
  pickupTime: z.string().trim().min(1, 'Pickup time is required'),
  specialInstructions: z.string().trim().optional().transform((value) => value || undefined),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
})

export function toCents(value: number) {
  return Math.round(value * 100)
}

export function formatCurrencyFromCents(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value / 100)
}

export function generateReservationCode() {
  return `RES-${Date.now().toString(36).toUpperCase()}`
}

export function generateOrderNumber() {
  return `KK-${Date.now().toString(36).toUpperCase()}`
}
