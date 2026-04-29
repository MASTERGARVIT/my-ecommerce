'use client'

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store"; 
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
 
export default function SuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const [orderDetails, setOrderDetails] = useState(null)
  const [loading, setLoading] = useState(true)
 
  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) {
        setLoading(false)
        return
      }
 
      try {
        const response = await fetch(`/api/orders/${orderId}`, {
          cache: 'no-store', // Ensure we get fresh data  
        })
        if (response.ok) {
          const data = await response.json()
          setOrderDetails(data)
        }
      } catch (error) {
        console.error('Error fetching order:', error)
      } finally {
        setLoading(false)
      }
    }
 
    fetchOrder()
  }, [orderId])
 
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white text-black rounded-lg p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-black mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">Thank you for your purchase.</p>
        </div>
 
        {loading ? (
          <p className="text-black mb-6">Loading order details...</p>
        ) : orderDetails ? (
          <div className="bg-gray-100 rounded p-4 mb-6 text-left">
            <div className="mb-3">
              <p className="text-gray-600 text-sm">Order ID</p>
              <p className="text-black font-bold text-lg">#{orderDetails.id}</p>
            </div>
            <div className="mb-3">
              <p className="text-gray-600 text-sm">Total Amount</p>
              <p className="text-black font-bold text-lg">₹{orderDetails.total?.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Status</p>
              <p className="text-green-600 font-bold text-lg capitalize">{orderDetails.status}</p>
            </div>
          </div>
        ) : (
          orderId && <p className="text-gray-600 mb-6">Could not load order details</p>
        )}
 
        <div className="space-y-3">
          <p className="text-gray-600 text-sm">
            We'll send you an email confirmation shortly. Your order will be delivered within 5-7 business days.
          </p>
 
          <div className="flex gap-3 mt-6">
            <Link
              href="/"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 px-4 rounded transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}