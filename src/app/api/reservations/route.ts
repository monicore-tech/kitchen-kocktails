import { NextRequest, NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { prisma } from '@/lib/prisma'
import { generateReservationCode, reservationSchema } from '@/lib/commerce'

export async function GET() {
  try {
    const reservations = await prisma.reservation.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(reservations)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch reservations' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const payload = reservationSchema.parse(body)

    const reservation = await prisma.reservation.create({
      data: {
        confirmationCode: generateReservationCode(),
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        phone: payload.phone,
        location: payload.location,
        date: payload.date,
        time: payload.time,
        guests: payload.guests,
        occasion: payload.occasion ?? null,
        notes: payload.notes ?? null,
      },
    })
    return NextResponse.json(reservation, { status: 201 })
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: 'Invalid reservation data', details: error.issues }, { status: 400 })
    }

    return NextResponse.json({ error: 'Failed to create reservation' }, { status: 500 })
  }
}
