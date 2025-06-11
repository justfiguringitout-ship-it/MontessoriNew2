import { Storage } from '@google-cloud/storage';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// backend/src/services/file/StorageService.js
// keep these outside the class – simple singleton
let bucketInitialised = false;
let bucketInstance;   // optional: reuse the Storage bucket object

export class StorageService {
  constructor() {
    if (bucketInstance) {
      // reuse the first-created bucket & storage client
      this.bucket = bucketInstance;
      return;
    }

    this.storage = new Storage({
      projectId: process.env.GCS_PROJECT_ID,
      keyFilename: process.env.GCS_KEYFILE_PATH,
    });
    this.bucketName = process.env.GCS_BUCKET_NAME;
    this.bucket = this.storage.bucket(this.bucketName);

    if (!bucketInitialised) {
      this.initialiseBucketOnce()
        .catch(err => console.error('❌ GCS init:', err.message));
    }

    // remember singleton values
    bucketInitialised = true;
    bucketInstance    = this.bucket;
  }

  async initialiseBucketOnce() {
    // 1) create bucket if it does not exist
    const [exists] = await this.bucket.exists();
    if (!exists) {
      await this.bucket.create({ location: 'US', storageClass: 'STANDARD' });
      console.log(`✅ Created bucket ${this.bucketName}`);
    }

    // 2) only update CORS if it's *different* (avoids needless writes)
    const desiredCors = [{
      maxAgeSeconds: 3600,
      method: ['GET', 'HEAD'],
      origin: [process.env.FRONTEND_URL || 'http://localhost:3000'],
      responseHeader: ['Content-Type', 'Access-Control-Allow-Origin']
    }];

    const [metaData] = await this.bucket.getMetadata();
    const currentCors = metaData.cors;

    const same = JSON.stringify(currentCors) === JSON.stringify(desiredCors);
    if (!same) {
      await this.bucket.setCorsConfiguration(desiredCors);
      console.log(`✅ CORS updated for ${this.bucketName}`);
    }

    console.log(`✅ Google Cloud Storage bucket ${this.bucketName} ready`);
  }

  generateFileName(contentType, description, userId) {
    // Sanitize description for filename safety
    const sanitizedDescription = this.sanitizeForFilename(description);
    
    // Generate timestamp
    const timestamp = this.generateTimestamp();
    
    // Generate short UUID for uniqueness
    const shortId = uuidv4().substring(0, 8);
    
    // Construct filename with extension
    const extension = this.getFileExtension(contentType);
    const fileName = `${contentType}_${sanitizedDescription}_${timestamp}_${shortId}.${extension}`;
    
    // Include user folder structure
    return `content/${userId}/${fileName}`;
  }

  sanitizeForFilename(input) {
    return input
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '_') // Replace spaces with underscores
      .substring(0, 50); // Limit length
  }

  generateTimestamp() {
    const now = new Date();
    return `${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}_${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}`;
  }

  getFileExtension(contentType) {
    const extensions = {
      'activity': 'pdf',
      'worksheet': 'pdf',
      'coloring_page': 'pdf',
      'math_worksheet': 'pdf',
      'word_family': 'pdf',
      'image': 'png',
      'thumbnail': 'jpg'
    };
    return extensions[contentType] || 'pdf';
  }

  async uploadFile(buffer, fileName, metadata = {}) {
    try {
      const file = this.bucket.file(fileName);
      
      // Determine content type
      const contentType = this.getContentType(fileName);
      
      // Upload file
      await file.save(buffer, {
        metadata: {
          contentType,
          metadata: {
            ...metadata,
            uploadedAt: new Date().toISOString(),
          }
        },
        public: true, // Make files publicly accessible
        validation: 'crc32c',
      });

      // Get public URL
      const publicUrl = `https://storage.googleapis.com/${this.bucketName}/${fileName}`;
      
      console.log(`📁 File uploaded: ${fileName}`);
      
      return {
        success: true,
        fileName,
        url: publicUrl,
        size: buffer.length,
        contentType
      };
    } catch (error) {
      console.error('❌ File upload failed:', error);
      throw new Error(`Failed to upload file: ${error.message}`);
    }
  }

  async uploadBase64Image(base64Data, fileName, metadata = {}) {
    try {
      // Remove data URL prefix if present
      const base64String = base64Data.replace(/^data:image\/[a-z]+;base64,/, '');
      const buffer = Buffer.from(base64String, 'base64');
      
      return await this.uploadFile(buffer, fileName, metadata);
    } catch (error) {
      throw new Error(`Failed to upload base64 image: ${error.message}`);
    }
  }

  async generateThumbnail(originalBuffer, fileName) {
    try {
      // For now, we'll use the original image as thumbnail
      // In a production app, you'd want to use a library like sharp to resize
      const thumbnailFileName = fileName.replace(/\.[^/.]+$/, '_thumb.jpg');
      
      return await this.uploadFile(originalBuffer, thumbnailFileName, {
        type: 'thumbnail'
      });
    } catch (error) {
      console.error('❌ Thumbnail generation failed:', error);
      return null; // Non-critical failure
    }
  }

  getContentType(fileName) {
    const ext = path.extname(fileName).toLowerCase();
    const contentTypes = {
      '.pdf': 'application/pdf',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.svg': 'image/svg+xml',
    };
    return contentTypes[ext] || 'application/octet-stream';
  }

  async deleteFile(fileName) {
    try {
      const file = this.bucket.file(fileName);
      await file.delete();
      
      console.log(`🗑️ File deleted: ${fileName}`);
      return { success: true };
    } catch (error) {
      console.error('❌ File deletion failed:', error);
      throw new Error(`Failed to delete file: ${error.message}`);
    }
  }

  async getFileMetadata(fileName) {
    try {
      const file = this.bucket.file(fileName);
      const [metadata] = await file.getMetadata();
      
      return {
        name: metadata.name,
        size: parseInt(metadata.size),
        contentType: metadata.contentType,
        created: metadata.timeCreated,
        updated: metadata.updated,
        publicUrl: `https://storage.googleapis.com/${this.bucketName}/${fileName}`
      };
    } catch (error) {
      throw new Error(`Failed to get file metadata: ${error.message}`);
    }
  }

  async listFiles(prefix = '', maxResults = 100) {
    try {
      const [files] = await this.bucket.getFiles({
        prefix,
        maxResults,
      });

      return files.map(file => ({
        name: file.name,
        publicUrl: `https://storage.googleapis.com/${this.bucketName}/${file.name}`,
      }));
    } catch (error) {
      throw new Error(`Failed to list files: ${error.message}`);
    }
  }

  async cleanupOldFiles(olderThanDays = 30) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - olderThanDays);

      const [files] = await this.bucket.getFiles();
      const filesToDelete = [];

      for (const file of files) {
        const [metadata] = await file.getMetadata();
        const fileDate = new Date(metadata.timeCreated);
        
        if (fileDate < cutoffDate) {
          filesToDelete.push(file.name);
          await file.delete();
        }
      }

      console.log(`🧹 Cleaned up ${filesToDelete.length} old files`);
      return {
        success: true,
        deletedCount: filesToDelete.length,
        deletedFiles: filesToDelete
      };
    } catch (error) {
      throw new Error(`Failed to cleanup old files: ${error.message}`);
    }
  }

  // Helper method to get signed URLs for temporary access
  async getSignedUrl(fileName, expirationMinutes = 60) {
    try {
      const file = this.bucket.file(fileName);
      
      const [signedUrl] = await file.getSignedUrl({
        action: 'read',
        expires: Date.now() + expirationMinutes * 60 * 1000,
      });

      return signedUrl;
    } catch (error) {
      throw new Error(`Failed to generate signed URL: ${error.message}`);
    }
  }
}