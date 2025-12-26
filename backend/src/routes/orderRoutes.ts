import express, { Request, Response } from 'express';
import Order from '../models/Order';
import Cart from '../models/Cart';
import Product from '../models/Product';

const router = express.Router();

// Create order
router.post('/', async (req: Request, res: Response) => {
  try {
    const { sessionId, customerName, customerEmail, shippingAddress } = req.body;

    const cart = await Cart.findOne({ sessionId }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Generate order number
    const orderNumber = `WH-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order items
    const orderItems = cart.items.map((item: any) => ({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    }));

    // Create order
    const order = new Order({
      orderNumber,
      items: orderItems,
      total: cart.total,
      customerName,
      customerEmail,
      shippingAddress,
      status: 'pending',
    });

    // Update stock quantities
    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stockQuantity -= item.quantity;
        if (product.stockQuantity <= 0) {
          product.inStock = false;
        }
        await product.save();
      }
    }

    await order.save();
    
    // Clear cart
    await Cart.findByIdAndDelete(cart._id);

    res.status(201).json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get order by order number
router.get('/:orderNumber', async (req: Request, res: Response) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber }).populate('items.product');
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

