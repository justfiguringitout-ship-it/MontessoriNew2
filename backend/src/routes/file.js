import express from 'express';
import multer from 'multer';
import { StorageService } from '../services/file/StorageService.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const storageService = new StorageService();

// Configure Multer for in-memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB file size limit
  },
});

/**
 * @route   POST /api/files/upload
 * @desc    Upload a file to Google Cloud Storage
 * @access  Private
 */
router.post(
  '/upload',
  authenticateToken,
  upload.single('file'), // 'file' is the name of the form field
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded.' });
      }

      const originalName = req.file.originalname;
      const buffer = req.file.buffer;
      const userId = req.user.id;

      // Use a generic content type for now, or derive from file extension
      const contentType = req.body.contentType || 'user_upload'; 
      
      const fileName = storageService.generateFileName(contentType, originalName, userId);

      const result = await storageService.uploadFile(buffer, fileName, {
        userId,
        originalName,
      });

      res.status(200).json({
        success: true,
        message: 'File uploaded successfully',
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router; 