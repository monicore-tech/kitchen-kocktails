import { NextRequest, NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { prisma } from '@/lib/prisma'
import { generateOrderNumber, orderSchema, toCents } from '@/lib/commerce'

const TAX_RATE = 0.0825

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(orders)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const payload = orderSchema.parse(body)

    const subtotalCents = payload.items.reduce(
      (total, item) => total + toCents(item.price) * item.quantity,
      0
    )
    const taxCents = Math.round(subtotalCents * TAX_RATE)
    const totalCents = subtotalCents + taxCents

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        customerName: payload.customerName,
        email: payload.email,
        phone: payload.phone,
        location: payload.location,
        fulfillmentType: payload.fulfillmentType,
        pickupTime: payload.pickupTime,
        specialInstructions: payload.specialInstructions ?? null,
        subtotalCents,
        taxCents,
        totalCents,
        items: {
          create: payload.items.map((item) => ({
            menuItemId: item.menuItemId,
            name: item.name,
            category: item.category,
            unitPriceCents: toCents(item.price),
            quantity: item.quantity,
            lineTotalCents: toCents(item.price) * item.quantity,
          })),
        },
      },
      include: { items: true },
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: 'Invalid order data', details: error.issues }, { status: 400 })
    }

    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
