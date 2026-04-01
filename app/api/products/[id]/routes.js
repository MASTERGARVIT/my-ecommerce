import { prisma } from '@/lib/prisma'

export async function GET(request, { params }) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(params.id) }
    })
    if (!product) {
      return Response.json({ error: 'Product not found' }, { status: 404 })
    }
    return Response.json(product)
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    await prisma.product.delete({
      where: { id: parseInt(params.id) }
    })
    return Response.json({ message: 'Product deleted' })
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}