'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'
import Link from 'next/link'

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
  }, [id])

  const handleAddToCart = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-xl">Loading product...</p>
      </div>
    )
  }

  if (!product || product.error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <p className="text-gray-500 text-xl">Product not found.</p>
        <Link href="/products" className="text-blue-600 hover:underline">
          Back to Products
        </Link>
      </div>
    )
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">

      {/* Back Link */}
      <Link href="/products" className="text-blue-600 hover:underline mb-8 inline-block">
        ← Back to Products
      </Link>

      <div className="bg-white rounded-xl shadow p-8 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover rounded-xl"
        />

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-blue-600">
              ₹{product.price}
            </span>
            <span className="text-sm text-gray-400">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-3 rounded-xl font-bold text-white transition ${
              product.stock === 0
                ? 'bg-gray-300 cursor-not-allowed'
                : added
                ? 'bg-green-500'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}>
            {product.stock === 0 ? 'Out of Stock' : added ? '✓ Added to Cart!' : 'Add to Cart'}
          </button>
        </div>

      </div>
    </main>
  )
}