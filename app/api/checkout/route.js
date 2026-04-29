import { prisma } from '@/lib/prisma'
import Razorpay from 'razorpay'

export const runtime = "nodejs";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})
 
export async function POST(request) {
  try {
    const body = await request.json()
    const { items, total } = body
 
    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(total * 100), // Amount in paise (1 rupee = 100 paise)
      currency: 'INR',
      receipt: 'receipt_' + Date.now(),
    })
 
    // Save order to database as pending
    const order = await prisma.order.create({
      data: {
        total: parseFloat(total),
        status: 'pending',
        items: {
          create: items.map((item) => ({
            quantity: item.quantity,
            productId: item.id,
          })),
        },
      },
    })
 
    return Response.json({
      success: true,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      orderId: order.id,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}