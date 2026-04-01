import { prisma } from '@/lib/prisma'

export async function POST(request) {
  try {
    const body = await request.json()
    const { items, total } = body

    // Create the order in database
    const order = await prisma.order.create({
      data: {
        total: parseFloat(total),
        status: 'paid',
        items: {
          create: items.map((item) => ({
            quantity: item.quantity,
            productId: item.id,
          })),
        },
      },
    })

    return Response.json({ success: true, orderId: order.id })

  } catch (error) {
    console.error(error)
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}