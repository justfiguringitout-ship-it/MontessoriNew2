import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { rateContent, flagContent, searchContent } from '../controllers/contentController.js';

const router = express.Router();

// GET /api/content/search - Publicly searchable
router.get('/search', searchContent);

// GET /api/content/:id
router.get('/:id', async (req, res) => {
  res.status(501).json({ message: 'Get content by ID endpoint - to be implemented' });
});

// POST /api/content/:id/rate
router.post('/:id/rate', authenticateToken, rateContent);

// POST /api/content/:id/flag
router.post('/:id/flag', authenticateToken, flagContent);

// GET /api/content/discover/trending
router.get('/discover/trending', async (req, res) => {
  res.status(501).json({ message: 'Trending content endpoint - to be implemented' });
});

// GET /api/content/discover/recommendations
router.get('/discover/recommendations', async (req, res) => {
  res.status(501).json({ message: 'Content recommendations endpoint - to be implemented' });
});

export default router;