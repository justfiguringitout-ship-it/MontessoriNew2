import express from 'express';
import { ActivityGenerationService } from '../services/generation/ActivityGenerationService.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireActiveSubscription, checkUsageLimit, requireTier } from '../middleware/subscriptionMiddleware.js';
import { WordFamilyService } from '../services/generation/WordFamilyService.js';
import { MathWorksheetService } from '../services/generation/MathWorksheetService.js';
import { ColoringPageService } from '../services/generation/ColoringPageService.js';
import { StorageService } from '../services/file/StorageService.js';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const activityService = new ActivityGenerationService();
const wordFamilyService = new WordFamilyService();
const mathWorksheetService = new MathWorksheetService();
const coloringPageService = new ColoringPageService();
const storageService = new StorageService();
const prisma = new PrismaClient();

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

// POST /api/generate/worksheet - Protected route, requires at least 'starter' tier
router.post('/worksheet', 
  authenticateToken, 
  requireActiveSubscription, 
  // requireTier('starter'), // Temporarily disabled for testing
  checkUsageLimit, 
  async (req, res, next) => {
    try {
      const { worksheetType, ...options } = req.body;
      const userId = req.user.id;
      
      let result;
      let title;

      switch (worksheetType) {
        case 'word-family':
          if (!options.baseWord || !options.fontStyle) {
            return res.status(400).json({ error: 'baseWord and fontStyle are required for word-family worksheets.' });
          }
          result = await wordFamilyService.generateWorksheet(options);
          title = `Word Family Worksheet - ${options.baseWord}`;
          break;
        case 'math':
          if (!options.problemType || !options.difficulty) {
            return res.status(400).json({ error: 'problemType and difficulty are required for math worksheets.' });
          }
          result = await mathWorksheetService.generateWorksheet(options);
          title = `${options.difficulty} ${options.problemType} Worksheet`;
          break;
        default:
          return res.status(400).json({ error: 'Invalid worksheetType specified.' });
      }

      const fileName = storageService.generateFileName(worksheetType, title, userId);
      const uploadResult = await storageService.uploadFile(result.pdfBuffer, fileName, { userId, title });

      // Save metadata to the database
      await prisma.contentGeneration.create({
        data: {
          userId,
          contentType: worksheetType,
          generationMethod: 'ai',
          parameters: options,
          status: 'completed',
          gcsObjectName: fileName,
          fileUrl: uploadResult.url,
          fileSize: result.pdfBuffer.length,
          mimeType: 'application/pdf',
          tags: result.tags,
          isPublic: options.isPublic || false,
        }
      });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
      res.send(result.pdfBuffer);

    } catch (error) {
      next(error);
    }
});

// POST /api/generate/coloring-page - Protected route, requires at least 'premium' tier
router.post('/coloring-page', 
  authenticateToken, 
  requireActiveSubscription, 
  requireTier('premium'),
  checkUsageLimit, 
  async (req, res, next) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'A prompt is required to generate a coloring page.' });
      }

      const pdfBuffer = await coloringPageService.generateWorksheet({ prompt });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="coloring-page-${prompt.slice(0, 20)}.pdf"`);
      res.send(pdfBuffer);

    } catch (error) {
      next(error);
    }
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