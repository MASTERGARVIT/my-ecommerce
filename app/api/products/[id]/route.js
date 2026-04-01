import { prisma } from '@/lib/prisma'

export async function GET(request, context) {
  try {
    const params = await context.params
    const id = parseInt(params.id)
    
    const product = await prisma.product.findUnique({
      where: { id: id }
    })

    if (!product) {
      return Response.json({ error: 'Product not found' }, { status: 404 })
    }

    return Response.json(product)
  } catch (error) {
    console.error(error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(request, context) {
  try {
    const params = await context.params
    const id = parseInt(params.id)

    await prisma.product.delete({
      where: { id: id }
    })

    return Response.json({ message: 'Product deleted' })
  } catch (error) {
    console.error(error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}