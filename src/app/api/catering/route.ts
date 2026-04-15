import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const inquiry = await prisma.cateringInquiry.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        city: body.city,
        eventType: body.eventType,
        eventDate: body.eventDate,
        guestCount: parseInt(body.guestCount),
        message: body.message || null,
      },
    })
    return NextResponse.json(inquiry, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to submit catering inquiry' }, { status: 500 })
  }
}
