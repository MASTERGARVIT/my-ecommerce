'use client'

import { useCartStore } from '@/store/cartStore'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (items.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <div className="text-6xl">🛒</div>
        <h2 className="text-2xl font-bold text-blue-600">Your cart is empty</h2>
        <p className="text-gray-400">Add some products to get started</p>
        <Link href="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="bg-white rounded-xl shadow overflow-hidden mb-6">
        {items.map((item) => (
          <div key={item.id}
            className="flex items-center gap-4 p-6 border-b last:border-b-0">

            {/* Product Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-lg"
            />

            {/* Product Info */}
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-blue-600 font-bold">₹{item.price}</p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                className="w-8 h-8 text-blue-600 rounded-full font-bold hover:bg-gray-200 transition">
                −
              </button>
              <span className="w-8 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 text-blue-600 rounded-full font-bold hover:bg-gray-200 transition">
                +
              </button>
            </div>

            {/* Item Total */}
            <p className="font-bold w-20 text-right">
              ₹{(item.price * item.quantity).toFixed(2)}
            </p>

            {/* Remove Button */}
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-400 hover:text-red-600 transition text-xl ml-2">
              ✕
            </button>

          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold">₹{total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center mb-6 text-xl font-bold">
          <span>Total</span>
          <span className="text-blue-600">₹{total.toFixed(2)}</span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={clearCart}
            className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition">
            Clear Cart
          </button>
          <Link href="/checkout"
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-center hover:bg-blue-700 transition">
            Proceed to Checkout
          </Link>
        </div>
      </div>

    </main>
  )
}