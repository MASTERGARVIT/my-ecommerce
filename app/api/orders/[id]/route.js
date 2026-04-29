import { prisma } from '@/lib/prisma'
 
// GET order details
export async function GET(request, { params }) {
  try {
    const { id } = params
 
    const order = await prisma.order.findUnique({
      where: { id: parseInt(id) },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })
 
    if (!order) {
      return Response.json({ error: 'Order not found' }, { status: 404 })
    }
 
    return Response.json(order)
  } catch (error) {
    console.error('Order fetch error:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}
 
// PUT update order status
export async function PUT(request, { params }) {
  try {
    const { id } = params
    const body = await request.json()
    const { status, paymentId } = body
 
    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        status: status || 'paid',
        // Optionally store payment ID if needed
      },
    })
 
    return Response.json(order)
  } catch (error) {
    console.error('Order update error:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}