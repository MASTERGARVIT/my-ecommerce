import { prisma } from '@/lib/prisma'
 
// GET all products
export async function GET(request) {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })
    return Response.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}
 
// POST create new product
export async function POST(request) {
  try {
    const body = await request.json()
    const { name, price, description, image, stock } = body
 
    // Validate input
    if (!name || !price || !description || !image || stock === undefined) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
 
    const product = await prisma.product.create({
      data: {
        name,
        price: parseFloat(price),
        description,
        image,
        stock: parseInt(stock),
      },
    })
 
    return Response.json(product)
  } catch (error) {
    console.error('Error creating product:', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}