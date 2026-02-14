import { Router } from 'express';
import * as sink from '../core/sink.js';

const router = Router();

router.post('/append', (req, res) => {
  const { type, payload } = req.body;
  if (!type) {
    return res.status(400).json({ error: 'type required' });
  }
  const event = sink.append(type, payload || {});
  res.json(event);
});

router.get('/events', (req, res) => {
  res.json(sink.getEvents());
});

router.get('/state', (req, res) => {
  res.json(sink.getState());
});

router.post('/replay', (req, res) => {
  res.json(sink.replay());
});

export default router;
