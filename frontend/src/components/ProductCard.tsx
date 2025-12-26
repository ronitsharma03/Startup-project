import { Link } from 'react-router-dom'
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
  rating?: number
}

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product._id, 1)
  }

  return (
    <Link to={`/products/${product._id}`}>
      <div className="card-hover h-full flex flex-col group">
        <div className="relative h-64 bg-gray-100 overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          {!product.inStock && (
            <div className="absolute top-3 right-3 bg-gray-900/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-md text-xs font-semibold">
              Out of Stock
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className={`inline-block px-3 py-1 rounded-md text-xs font-semibold ${
              product.category === 'anime'
                ? 'bg-primary/90 text-white'
                : 'bg-accent/90 text-gray-900'
            }`}>
              {product.category.toUpperCase()}
            </span>
          </div>
        </div>
        
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
            {product.rating && (
              <div className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-md">
                <svg className="w-4 h-4 text-accent fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
                <span className="text-sm font-semibold text-gray-700">{product.rating.toFixed(1)}</span>
              </div>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-2.5 rounded-lg font-semibold transition-all ${
              product.inStock
                ? 'btn-primary text-sm'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard

