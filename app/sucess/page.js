'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function SuccessPage() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    setShow(true)
  }, [])

  return (
    <main className="flex flex-col justify-center items-center min-h-screen px-6 text-center">

      {/* Animated Checkmark */}
      <div className={`transition-all duration-700 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 mx-auto">
          <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      {/* Message */}
      <div className={`transition-all duration-700 delay-300 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Order Placed Successfully! 🎉
        </h1>
        <p className="text-gray-500 text-lg mb-2">
          Thank you for your purchase.
        </p>
        <p className="text-gray-400 mb-10">
          Your order has been received and is being processed.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products"
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
            Continue Shopping
          </Link>
          <Link href="/"
            className="border border-gray-300 text-gray-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition">
            Back to Home
          </Link>
        </div>
      </div>

    </main>
  )
}