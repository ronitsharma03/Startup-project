import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import ProductCard from '../components/ProductCard'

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

const Products = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>(searchParams.get('category') || '')

  useEffect(() => {
    fetchProducts()
  }, [category])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const params: any = {}
      if (category) params.category = category
      if (search) params.search = search

      const response = await axios.get('/api/products', { params })
      setProducts(response.data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchProducts()
  }

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory)
    setSearchParams(newCategory ? { category: newCategory } : {})
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="section-title text-center">
          <span className="gradient-text">Our Collection</span>
        </h1>
        <p className="section-subtitle text-center max-w-2xl mx-auto">
          Discover premium wobble head toys featuring your favorite characters
        </p>
      </div>

      {/* Filters */}
      <div className="mb-12 space-y-6">
        <form onSubmit={handleSearch} className="flex gap-4 max-w-2xl mx-auto">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search characters or products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-12"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button type="submit" className="btn-primary">
            Search
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => handleCategoryChange('')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              !category
                ? 'bg-primary text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            All Products
          </button>
          <button
            onClick={() => handleCategoryChange('anime')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              category === 'anime'
                ? 'bg-primary text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            Anime
          </button>
          <button
            onClick={() => handleCategoryChange('cartoon')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              category === 'cartoon'
                ? 'bg-primary text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            Cartoon
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="text-center py-20">
          <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-lg text-gray-600">Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-lg text-gray-600">No products found. Try a different search!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Products

