import Link from 'next/link'

export default function HomePage() {
  return (
    <main>

      {/* Hero Banner */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to MyShop</h1>
        <p className="text-xl mb-8 text-blue-100">Discover amazing products at great prices</p>
        <Link href="/products"
          className="bg-white text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition">
          Shop Now
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        
        <div className="p-6 bg-white rounded-xl shadow">
          <div className="text-4xl mb-4">🚚</div>
          <h3 className="text-lg font-bold mb-2">Free Shipping</h3>
          <p className="text-gray-500">On all orders over ₹500</p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow">
          <div className="text-4xl mb-4">🔒</div>
          <h3 className="text-lg font-bold mb-2">Secure Payments</h3>
          <p className="text-gray-500">100% secure with Stripe</p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow">
          <div className="text-4xl mb-4">↩️</div>
          <h3 className="text-lg font-bold mb-2">Easy Returns</h3>
          <p className="text-gray-500">30-day return policy</p>
        </div>

      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to start shopping?</h2>
        <p className="text-gray-600 mb-8">Browse our full collection of products</p>
        <Link href="/products"
          className="bg-blue-600 text-white font-bold px-8 py-3 rounded-full hover:bg-blue-700 transition">
          View All Products
        </Link>
      </section>

    </main>
  )
}
