import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import axios from 'axios'

interface CartItem {
  _id: string
  product: {
    _id: string
    name: string
    price: number
    image: string
  }
  quantity: number
}

interface CartContextType {
  cart: any
  loading: boolean
  addToCart: (productId: string, quantity: number) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  removeFromCart: (itemId: string) => Promise<void>
  getCart: () => Promise<void>
  clearCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [sessionId] = useState(() => {
    let id = localStorage.getItem('sessionId')
    if (!id) {
      id = `session-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`
      localStorage.setItem('sessionId', id)
    }
    return id
  })

  const getCart = async () => {
    try {
      const response = await axios.get(`/api/cart/${sessionId}`)
      setCart(response.data)
    } catch (error) {
      console.error('Error fetching cart:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const addToCart = async (productId: string, quantity: number = 1) => {
    try {
      const response = await axios.post(`/api/cart/${sessionId}/items`, {
        productId,
        quantity,
      })
      setCart(response.data)
    } catch (error: any) {
      console.error('Error adding to cart:', error)
      alert(error.response?.data?.error || 'Failed to add item to cart')
    }
  }

  const updateQuantity = async (itemId: string, quantity: number) => {
    try {
      const response = await axios.put(`/api/cart/${sessionId}/items/${itemId}`, {
        quantity,
      })
      setCart(response.data)
    } catch (error: any) {
      console.error('Error updating cart:', error)
      alert(error.response?.data?.error || 'Failed to update cart')
    }
  }

  const removeFromCart = async (itemId: string) => {
    try {
      const response = await axios.delete(`/api/cart/${sessionId}/items/${itemId}`)
      setCart(response.data)
    } catch (error: any) {
      console.error('Error removing from cart:', error)
      alert(error.response?.data?.error || 'Failed to remove item from cart')
    }
  }

  const clearCart = async () => {
    try {
      await axios.delete(`/api/cart/${sessionId}`)
      setCart(null)
    } catch (error) {
      console.error('Error clearing cart:', error)
    }
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        getCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

