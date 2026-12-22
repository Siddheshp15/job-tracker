import { Router } from 'express';
import mongoose from 'mongoose';
import Application from '../models/Application.js';

const router = Router();
const FIELDS = ['company', 'role', 'status', 'appliedOn', 'notes'];

// Copy only allowed fields, so clients cannot set _id, createdAt, etc.
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

// Runs for every route that has :id
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid id' });
  next();
});

// Express 5 forwards errors from async handlers to the error middleware
router.get('/', async (req, res) => {
  res.json(await Application.find().sort({ appliedOn: -1, createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

router.put('/:id', async (req, res) => {
  const item = await Application.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Application not found' });
  item.set(pick(req.body));
  res.json(await item.save()); // save() runs schema validation
});

router.delete('/:id', async (req, res) => {
  const item = await Application.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ error: 'Application not found' });
  res.status(204).end();
});

export default router;
