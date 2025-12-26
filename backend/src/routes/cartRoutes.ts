import express, { Request, Response } from 'express';
import Cart from '../models/Cart';
import Product from '../models/Product';

const router = express.Router();

// Get or create cart
router.get('/:sessionId', async (req: Request, res: Response) => {
  try {
    let cart = await Cart.findOne({ sessionId: req.params.sessionId }).populate('items.product');
    if (!cart) {
      cart = new Cart({ sessionId: req.params.sessionId, items: [], total: 0 });
      await cart.save();
    }
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Add item to cart
router.post('/:sessionId/items', async (req: Request, res: Response) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.stockQuantity < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    let cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (!cart) {
      cart = new Cart({ sessionId: req.params.sessionId, items: [], total: 0 });
    }

    const existingItemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    // Calculate total
    await cart.populate('items.product');
    cart.total = cart.items.reduce(
      (sum, item: any) => sum + item.product.price * item.quantity,
      0
    );

    await cart.save();
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update cart item quantity
router.put('/:sessionId/items/:itemId', async (req: Request, res: Response) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const item = cart.items.id(req.params.itemId);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    item.quantity = quantity;
    await cart.populate('items.product');
    cart.total = cart.items.reduce(
      (sum, item: any) => sum + item.product.price * item.quantity,
      0
    );

    await cart.save();
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Remove item from cart
router.delete('/:sessionId/items/:itemId', async (req: Request, res: Response) => {
  try {
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items.pull(req.params.itemId);
    await cart.populate('items.product');
    cart.total = cart.items.reduce(
      (sum, item: any) => sum + item.product.price * item.quantity,
      0
    );

    await cart.save();
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Clear cart
router.delete('/:sessionId', async (req: Request, res: Response) => {
  try {
    const cart = await Cart.findOneAndDelete({ sessionId: req.params.sessionId });
    res.json({ message: 'Cart cleared' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

