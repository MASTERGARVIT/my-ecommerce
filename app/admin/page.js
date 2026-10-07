'use client'
 
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
 
export default function AdminPage() {
  const router = useRouter()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
    stock: '',
  })
 
  useEffect(() => {
    fetchProducts()
  }, [])
 
  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }
 
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
 
  const handleAddProduct = async () => {
    if (!formData.name || !formData.price || !formData.description || !formData.image || !formData.stock) {
      alert('Please fill all fields')
      return
    }
 
    setLoading(true)
 
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          price: parseFloat(formData.price),
          description: formData.description,
          image: formData.image,
          stock: parseInt(formData.stock),
        }),
      })
 
      if (response.ok) {
        alert('Product added successfully!')
        setFormData({ name: '', price: '', description: '', image: '', stock: '' })
        setShowForm(false)
        fetchProducts()
      } else {
        alert('Error adding product')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }
 
  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return
 
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      })
 
      if (response.ok) {
        alert('Product deleted successfully!')
        fetchProducts()
      } else {
        alert('Error deleting product')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error: ' + error.message)
    }
  }
 
  const handleLogout = () => {
    router.push('/admin/login')
  }
 
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded"
          >
            Logout
          </button>
        </div>
 
        {/* Add Product Button */}
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded mb-8"
        >
          {showForm ? 'Cancel' : '+ Add New Product'}
        </button>
 
        {/* Add Product Form */}
        {showForm && (
          <div className="bg-white text-black p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-bold mb-6 text-black">Add New Product</h2>
 
            <div className="mb-4">
              <label className="block text-black font-semibold mb-2">Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Blue Cotton T-Shirt"
                className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
 
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-black font-semibold mb-2">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="499"
                  step="0.01"
                  className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-black font-semibold mb-2">Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="50"
                  className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
 
            <div className="mb-4">
              <label className="block text-black font-semibold mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Comfortable 100% cotton t-shirt"
                rows="3"
                className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>
 
            <div className="mb-6">
              <label className="block text-black font-semibold mb-2">Image URL</label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className="w-full border border-gray-300 rounded px-4 py-2 text-black placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <p className="text-gray-600 text-sm mt-2">Use image URLs from Unsplash, Pexels, or Pixabay</p>
            </div>
 
            <button
              onClick={handleAddProduct}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 rounded"
            >
              {loading ? 'Adding...' : 'Add Product'}
            </button>
          </div>
        )}
 
        {/* Products List */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Products ({products.length})</h2>
 
          {products.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No products yet. Add your first product!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white text-black p-6 rounded-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded mb-4"
                  />
                  <h3 className="text-xl font-bold text-black mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-black">₹{product.price.toFixed(2)}</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-semibold">
                      Stock: {product.stock}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded"
                  >
                    Delete Product
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
// this it the end of the current idea but still running
