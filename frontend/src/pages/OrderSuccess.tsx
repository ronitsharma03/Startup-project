import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const OrderSuccess = () => {
  const { orderNumber } = useParams()
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (orderNumber) {
      fetchOrder()
    }
  }, [orderNumber])

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`/api/orders/${orderNumber}`)
      setOrder(response.data)
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-lg text-gray-600">Loading order details...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-20 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="section-title mb-4">
          <span className="gradient-text">Order Placed Successfully!</span>
        </h1>
        {order && (
          <>
            <p className="text-xl text-gray-700 mb-2">
              Order Number: <span className="font-heading font-bold text-primary">{order.orderNumber}</span>
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Thank you for your purchase! We'll send you a confirmation email shortly.
            </p>
            <div className="card p-6 mb-8 text-left">
              <h2 className="text-xl font-heading font-semibold text-gray-900 mb-4">Order Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-semibold text-gray-900">${order.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-semibold text-primary capitalize">{order.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Items:</span>
                  <span className="font-semibold text-gray-900">{order.items.length}</span>
                </div>
              </div>
            </div>
          </>
        )}
        <Link to="/products" className="btn-primary text-lg inline-flex items-center space-x-2">
          <span>Continue Shopping</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  )
}

export default OrderSuccess

