import express from 'express';
import auth from '../middleware/auth.js';
import Session from '../models/Sessions.js';

const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const sessions = await Session.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const session = await Session.create({ ...req.body, user: req.user.id });
    res.status(201).json(session);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const session = await Session.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!session) {
      return res.status(404).json({ msg: 'Session not found' });
    }
    res.json(session);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const session = await Session.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });
    if (!session) {
      return res.status(404).json({ msg: 'Session not found' });
    }
    res.json({ msg: 'Session deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;