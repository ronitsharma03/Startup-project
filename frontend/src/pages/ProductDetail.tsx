import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../context/CartContext'

interface Product {
  _id: string
  name: string
  description: string
  price: number
  image: string
  category: 'anime' | 'cartoon'
  character: string
  inStock: boolean
  stockQuantity: number
  rating?: number
  reviews?: number
}

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${id}`)
      setProduct(response.data)
    } catch (error) {
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (product && product.inStock) {
      addToCart(product._id, quantity)
      navigate('/cart')
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-lg text-gray-600">Loading product details...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-lg text-gray-600">Product not found!</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 text-gray-600 hover:text-primary font-medium flex items-center space-x-2 transition-colors group"
      >
        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span>Back to Products</span>
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="card p-6">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto rounded-lg"
            />
          ) : (
            <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <span className={`inline-block px-3 py-1.5 rounded-md text-xs font-semibold mb-4 ${
              product.category === 'anime'
                ? 'bg-primary/10 text-primary'
                : 'bg-accent/10 text-accent'
            }`}>
              {product.category.toUpperCase()}
            </span>
            <h1 className="text-4xl font-heading font-bold text-gray-900 mb-3">{product.name}</h1>
            <p className="text-lg text-gray-600">Character: <span className="font-semibold text-gray-900">{product.character}</span></p>
          </div>

          <div className="flex items-center space-x-6 pb-6 border-b border-gray-200">
            <span className="text-4xl font-heading font-bold text-gray-900">${product.price}</span>
            {product.rating && (
              <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
                <svg className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
                <span className="text-lg font-semibold text-gray-900">{product.rating.toFixed(1)}</span>
                {product.reviews && (
                  <span className="text-sm text-gray-500 ml-1">({product.reviews} reviews)</span>
                )}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-heading font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-6 pt-6 border-t border-gray-200">
            <div>
              <label className="block text-gray-700 font-semibold mb-3">Quantity</label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold transition-colors flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="text-2xl font-bold w-16 text-center text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                  className="w-11 h-11 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold transition-colors flex items-center justify-center"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                <span className="text-gray-600 text-sm">
                  {product.stockQuantity} available
                </span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
                product.inStock
                  ? 'btn-primary'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              {product.inStock ? `Add to Cart - $${(product.price * quantity).toFixed(2)}` : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

