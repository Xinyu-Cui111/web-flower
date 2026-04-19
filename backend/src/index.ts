import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { ensureMockUser } from './mockUser.ts';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Middleware to mock authentication
app.use(async (req, res, next) => {
  try {
    const user = await ensureMockUser();
    (req as any).user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Failed to authenticate user.' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Full House Flower Backend is running!',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/auth/me', (req, res) => {
  res.json((req as any).user);
});

app.get('/api/flowers', async (req, res) => {
  try {
    const flowers = await prisma.flower.findMany();
    // Parse tags back to array
    const mappedFlowers = flowers.map(f => ({
      ...f,
      tags: JSON.parse(f.tags)
    }));
    res.json(mappedFlowers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch flowers' });
  }
});

app.get('/api/flowers/:id', async (req, res) => {
  try {
    const flower = await prisma.flower.findUnique({
      where: { id: req.params.id }
    });
    if (!flower) {
      return res.status(404).json({ error: 'Flower not found' });
    }
    res.json({
      ...flower,
      tags: JSON.parse(flower.tags)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch flower' });
  }
});

// ================= WISHLIST ================= //
app.get('/api/wishlist', async (req, res) => {
  try {
    const user = (req as any).user;
    const wishlist = await prisma.wishlist.findUnique({
      where: { userId: user.id },
      include: {
        items: {
          include: { flower: true }
        }
      }
    });
    res.json(wishlist?.items || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

app.post('/api/wishlist/:flowerId', async (req, res) => {
  try {
    const user = (req as any).user;
    const { flowerId } = req.params;

    const wishlist = await prisma.wishlist.findUnique({ where: { userId: user.id } });
    if (!wishlist) return res.status(404).json({ error: 'Wishlist not found' });

    let item = await prisma.wishlistItem.findUnique({
      where: { wishlistId_flowerId: { wishlistId: wishlist.id, flowerId } }
    });

    if (!item) {
      item = await prisma.wishlistItem.create({
        data: { wishlistId: wishlist.id, flowerId }
      });
    }
    res.json({ success: true, item });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add to wishlist' });
  }
});

app.delete('/api/wishlist/:flowerId', async (req, res) => {
  try {
    const user = (req as any).user;
    const { flowerId } = req.params;

    const wishlist = await prisma.wishlist.findUnique({ where: { userId: user.id } });
    if (!wishlist) return res.status(404).json({ error: 'Wishlist not found' });

    await prisma.wishlistItem.delete({
      where: { wishlistId_flowerId: { wishlistId: wishlist.id, flowerId } }
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to remove from wishlist' });
  }
});

app.delete('/api/wishlist', async (req, res) => {
  try {
    const user = (req as any).user;
    const wishlist = await prisma.wishlist.findUnique({ where: { userId: user.id } });
    if (!wishlist) return res.status(404).json({ error: 'Wishlist not found' });

    await prisma.wishlistItem.deleteMany({
      where: { wishlistId: wishlist.id }
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to clear wishlist' });
  }
});

// ================= CART ================= //
app.get('/api/cart', async (req, res) => {
  try {
    const user = (req as any).user;
    const cart = await prisma.cart.findUnique({
      where: { userId: user.id },
      include: {
        items: {
          include: { flower: true }
        }
      }
    });
    res.json(cart?.items || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

app.post('/api/cart/:flowerId', async (req, res) => {
  try {
    const user = (req as any).user;
    const { flowerId } = req.params;
    const { quantity = 1 } = req.body;

    const cart = await prisma.cart.findUnique({ where: { userId: user.id } });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });

    let item = await prisma.cartItem.findUnique({
      where: { cartId_flowerId: { cartId: cart.id, flowerId } }
    });

    if (item) {
      item = await prisma.cartItem.update({
        where: { id: item.id },
        data: { quantity: item.quantity + quantity }
      });
    } else {
      item = await prisma.cartItem.create({
        data: { cartId: cart.id, flowerId, quantity }
      });
    }
    res.json({ success: true, item });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// ================= SUBSCRIPTION ================= //
app.post('/api/subscriptions', async (req, res) => {
  try {
    const user = (req as any).user;
    const { planType, duration, address } = req.body;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(startDate.getMonth() + duration);

    const subscription = await prisma.subscription.create({
      data: {
        userId: user.id,
        planType,
        duration,
        address: address || user.address,
        startDate,
        endDate
      }
    });

    res.json({ success: true, subscription });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create subscription' });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server is perfectly running on http://localhost:${port}`);
  console.log(`🌺 Database attached! Access /api/flowers to see data.`);
});
