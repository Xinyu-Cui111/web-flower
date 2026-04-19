import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Full House Flower Backend is running!',
    timestamp: new Date().toISOString()
  });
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

app.listen(port, () => {
  console.log(`🚀 Server is perfectly running on http://localhost:${port}`);
  console.log(`🌺 Database attached! Access /api/flowers to see data.`);
});
