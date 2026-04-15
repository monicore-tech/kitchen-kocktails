import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    const items = await prisma.menuItem.findMany({
      where: {
        available: true,
        ...(category ? { category } : {}),
      },
      orderBy: [{ isSignature: 'desc' }, { isNew: 'desc' }, { name: 'asc' }],
    })
    return NextResponse.json(items)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch menu items' }, { status: 500 })
  }
}
