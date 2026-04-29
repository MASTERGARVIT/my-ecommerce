'use client'
 
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Script from 'next/script'
 
export default function CheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
  })
 
  useEffect(() => {
    // Get cart from localStorage
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])
 
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
 
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
 
  const handlePlaceOrder = async () => {
    // Validate form
    if (!formData.fullName || !formData.email || !formData.address || !formData.city || !formData.pincode) {
      alert('Please fill all fields')
      return
    }
 
    if (cart.length === 0) {
      alert('Cart is empty')
      return
    }
 
    setLoading(true)
 
    try {
      // Call checkout API to create Razorpay order
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart,
          total: totalPrice,
        }),
      })
 
      const data = await response.json()
 
      if (!data.success) {
        alert('Error creating order: ' + data.error)
        setLoading(false)
        return
      }
 
      // Open Razorpay payment modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: 'MyShop',
        description: 'Order Payment',
        order_id: data.razorpayOrderId,
        handler: async function (response) {
          // Payment successful
          try {
            // Update order status to paid
            const updateResponse = await fetch(`/api/orders/${data.orderId}`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                status: 'paid',
                paymentId: response.razorpay_payment_id,
              }),
            })
 
            if (updateResponse.ok) {
              // Clear cart and redirect to success page
              localStorage.removeItem('cart')
              router.push(`/success?orderId=${data.orderId}`)
            }
          } catch (error) {
            console.error('Error updating order:', error)
            alert('Payment successful but error updating order. Contact support.')
          }
        },
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: '9000090000',
        },
        theme: {
          color: '#3399cc',
        },
      }
 
      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Error: ' + error.message)
      setLoading(false)
    }
  }
 
  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      
      <div className="min-h-screen bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-12 text-center">Checkout</h1>
 
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Shipping Details */}
            <div className="bg-white text-black p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6 text-black">Shipping Details</h2>
 
              <div className="mb-4">
                <label className="block text-black font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
 
              <div className="mb-4">
                <label className="block text-black font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
 
              <div className="mb-4">
                <label className="block text-black font-semibold mb-2">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Main Street"
                  className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
 
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-black font-semibold mb-2">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Mumbai"
                    className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-black font-semibold mb-2">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="400001"
                    className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
 
              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
              >
                {loading ? 'Processing...' : 'Pay with Razorpay'}
              </button>
            </div>
 
            {/* Order Summary */}
            <div>
              <div className="bg-white text-black p-8 rounded-lg sticky top-8">
                <h2 className="text-2xl font-bold mb-6 text-black">Order Summary</h2>
 
                {cart.length === 0 ? (
                  <p className="text-black text-center py-8">Your cart is empty</p>
                ) : (
                  <>
                    <div className="mb-6 max-h-64 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={item.id} className="flex justify-between mb-4 pb-4 border-b border-gray-200">
                          <div>
                            <p className="font-semibold text-black">{item.name}</p>
                            <p className="text-gray-600">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-semibold text-black">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
 
                    <div className="border-t-2 border-gray-300 pt-4">
                      <div className="flex justify-between text-lg font-bold text-black">
                        <span>Total</span>
                        <span>₹{totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </>
                )}
 
                <Link href="/cart" className="block text-center mt-6 text-blue-600 hover:underline">
                  Back to Cart
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}