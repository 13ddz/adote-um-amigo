import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

const publicDir = path.join(__dirname, '../');
app.use(express.static(publicDir));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/pets', async (_req, res) => {
  const pets = await prisma.pet.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(pets);
});

app.post('/api/adoptions', async (req, res) => {
  const { petId, name, email, message } = req.body ?? {};
  if (!petId || !name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const request = await prisma.adoptionRequest.create({
    data: { petId: Number(petId), name, email, message },
  });
  res.status(201).json(request);
});

app.post('/api/donations', async (req, res) => {
  const { name, email, type } = req.body ?? {};
  if (!name || !email || !type) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const donation = await prisma.donation.create({ data: { name, email, type } });
  res.status(201).json(donation);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on http://localhost:${port}`);
});
