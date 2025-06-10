import express from 'express';
import { ActivityGenerationService } from '../services/generation/ActivityGenerationService.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireActiveSubscription, checkUsageLimit } from '../middleware/subscriptionMiddleware.js';

const router = express.Router();
const activityService = new ActivityGenerationService();

// POST /api/generate/activity - Protected route requiring active subscription
router.post('/activity', 
  authenticateToken, 
  requireActiveSubscription, 
  checkUsageLimit, 
  async (req, res) => {
  try {
    // User ID is available from authenticateToken middleware
    const userId = req.user.id;
    
    // Extract request data, including the new contentType
    const { householdItems, childAge, activityType, difficulty, contentType } = req.body;

    // Validate required fields
    if (!householdItems || !childAge || !contentType) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'householdItems, childAge, and contentType are required'
      });
    }

    // Parse household items from string to array
    const itemsArray = householdItems
      .split(/[,\n]/)
      .map(item => item.trim())
      .filter(item => item.length > 0);

    // Create generation request in the format expected by ActivityGenerationService
    const generationRequest = {
      items: itemsArray,
      age: parseInt(childAge),
      activityType: contentType, // Use contentType for the generation service
      difficulty: difficulty || 'age-appropriate',
      provider: 'openai' // Default to OpenAI
    };

    // Generate content using the service
    const result = await activityService.generateActivities(generationRequest, userId);

    // Return successful response
    res.status(200).json({
      success: true,
      generationId: result.generation.id,
      activities: result.activities,
      message: 'Activities generated successfully'
    });

  } catch (error) {
    console.error('Error in activity generation route:', error);
    
    // Return error response
    res.status(500).json({
      success: false,
      error: 'Generation failed',
      message: error.message || 'An error occurred while generating activities'
    });
  }
});

// GET /api/generate/activity/status/:generationId - Protected route
router.get('/activity/status/:generationId', 
  authenticateToken, 
  requireActiveSubscription, 
  async (req, res) => {
  res.status(501).json({ message: 'Activity generation status endpoint - to be implemented' });
});

// POST /api/generate/worksheet - Protected route requiring subscription
router.post('/worksheet', 
  authenticateToken, 
  requireActiveSubscription, 
  checkUsageLimit, 
  async (req, res) => {
  res.status(501).json({ message: 'Worksheet generation endpoint - to be implemented' });
});

// POST /api/generate/coloring-page - Protected route requiring subscription
router.post('/coloring-page', 
  authenticateToken, 
  requireActiveSubscription, 
  checkUsageLimit, 
  async (req, res) => {
  res.status(501).json({ message: 'Coloring page generation endpoint - to be implemented' });
});

// Test endpoint to verify API keys and models
router.get('/test', async (req, res) => {
  try {
    const openaiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;
    
    res.status(200).json({
      success: true,
      openai: {
        keyPresent: !!openaiKey,
        keyPrefix: openaiKey ? openaiKey.substring(0, 8) + '...' : 'missing',
        model: 'gpt-4o-2024-05-13'
      },
      gemini: {
        keyPresent: !!geminiKey,
        keyPrefix: geminiKey ? geminiKey.substring(0, 8) + '...' : 'missing',
        model: 'gemini-2.5-pro-preview-06-05'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;