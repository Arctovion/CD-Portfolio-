import { Router } from 'express';
import SiteContent from '../models/SiteContent.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

async function getOrCreateContent() {
  let content = await SiteContent.findOne({ key: 'main' });
  if (!content) {
    content = await SiteContent.create({ key: 'main' });
  }
  return content;
}

router.get('/', async (_req, res) => {
  try {
    const content = await getOrCreateContent();
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/', requireAuth, async (req, res) => {
  try {
    const content = await SiteContent.findOneAndUpdate(
      { key: 'main' },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(content);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
