import { prisma } from '@/lib/prisma'
 
// GET single product by ID
export async function GET(request, { params }) {
  try {
    const { id } = params
 
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
      include: {
        orderItems: true,
      },
    })
 
    if (!product) {
      return Response.json({ error: 'Product not found' }, { status: 404 })
    }
 
    return Response.json(product)
  } catch (error) {
    console.error('Error fetching product:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}
 
// DELETE product by ID
export async function DELETE(request, { params }) {
  try {
    const { id } = params
 
    // Delete product and related order items
    await prisma.orderItem.deleteMany({
      where: {
        productId: parseInt(id),
      },
    })
 
    const product = await prisma.product.delete({
      where: { id: parseInt(id) },
    })
 
    return Response.json({ success: true, product })
  } catch (error) {
    console.error('Error deleting product:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}