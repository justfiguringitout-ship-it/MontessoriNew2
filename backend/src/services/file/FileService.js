import { StorageService } from './StorageService.js';
import { PDFGenerationService } from './PDFGenerationService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class FileService {
  constructor() {
    this.storageService = new StorageService();
    this.pdfService = new PDFGenerationService();
  }

  async saveGeneratedContent(contentData, contentType, userId, metadata = {}) {
    try {
      console.log(`💾 Saving ${contentType} content for user ${userId}`);

      let fileBuffer;
      let fileName;
      let description = metadata.description || contentType;

      // Handle different content types
      switch (contentType) {
        case 'activity':
          fileBuffer = await this.pdfService.generateActivityPDF(
            contentData.activities, 
            metadata
          );
          break;

        case 'math_worksheet':
          fileBuffer = await this.pdfService.generateMathWorksheetPDF(
            contentData, 
            metadata
          );
          break;

        case 'word_family':
          fileBuffer = await this.pdfService.generateWordFamilyPDF(
            contentData, 
            metadata
          );
          break;

        case 'coloring_page':
          // For coloring pages, contentData should be the image buffer
          fileBuffer = await this.pdfService.generateColoringPagePDF(
            contentData, 
            metadata
          );
          break;

        case 'image':
          // Direct image upload
          fileBuffer = contentData;
          break;

        default:
          throw new Error(`Unsupported content type: ${contentType}`);
      }

      // Generate filename
      fileName = this.storageService.generateFileName(contentType, description, userId);

      // Upload to storage
      const uploadResult = await this.storageService.uploadFile(
        fileBuffer, 
        fileName, 
        {
          contentType,
          userId,
          generatedAt: new Date().toISOString(),
          ...metadata
        }
      );

      // Generate thumbnail for images
      let thumbnailResult = null;
      if (contentType === 'image' || contentType === 'coloring_page') {
        thumbnailResult = await this.storageService.generateThumbnail(
          fileBuffer,
          fileName.replace(/\.[^/.]+$/, '_thumb.jpg')
        );
      }

      // Save content generation record to database
      const contentGeneration = await prisma.contentGeneration.create({
        data: {
          userId,
          contentType,
          generationMethod: metadata.generationMethod || 'ai',
          parameters: metadata.parameters || {},
          status: 'completed',
          filename: uploadResult.fileName,
          fileUrl: uploadResult.url,
          fileSize: uploadResult.size,
          thumbnailUrl: thumbnailResult?.url || null,
          pageCount: 1,
          difficultyLevel: metadata.difficultyLevel || null,
          targetAge: metadata.targetAge || null,
          completedAt: new Date()
        }
      });

      // Create search index entry
      await this.createSearchIndex(contentGeneration, metadata);

      console.log(`✅ Content saved successfully: ${uploadResult.fileName}`);

      return {
        success: true,
        contentId: contentGeneration.id,
        fileUrl: uploadResult.url,
        thumbnailUrl: thumbnailResult?.url || null,
        fileName: uploadResult.fileName,
        fileSize: uploadResult.size,
        contentType
      };

    } catch (error) {
      console.error('❌ Failed to save generated content:', error);
      throw new Error(`Failed to save content: ${error.message}`);
    }
  }

  async createSearchIndex(contentGeneration, metadata) {
    try {
      // Extract searchable text from metadata
      const searchableElements = [];
      
      if (metadata.title) searchableElements.push(metadata.title);
      if (metadata.description) searchableElements.push(metadata.description);
      if (metadata.subject) searchableElements.push(metadata.subject);
      if (metadata.concept) searchableElements.push(metadata.concept);
      if (metadata.learningObjectives) {
        searchableElements.push(...metadata.learningObjectives);
      }
      if (metadata.materialsUsed) {
        searchableElements.push(...metadata.materialsUsed);
      }

      const searchableText = searchableElements.join(' ');
      const title = metadata.title || `${contentGeneration.contentType} Activity`;
      const description = metadata.description || `Educational ${contentGeneration.contentType}`;

      await prisma.contentSearchIndex.create({
        data: {
          contentId: contentGeneration.id,
          title,
          description,
          contentType: contentGeneration.contentType,
          targetAge: contentGeneration.targetAge,
          difficultyLevel: contentGeneration.difficultyLevel,
          materialsUsed: metadata.materialsUsed || [],
          learningObjectives: metadata.learningObjectives || [],
          searchableText
        }
      });

      console.log(`🔍 Search index created for content ${contentGeneration.id}`);
    } catch (error) {
      console.error('❌ Failed to create search index:', error);
      // Don't throw error - search index creation failure shouldn't fail the whole operation
    }
  }

  async saveBase64Image(base64Data, contentType, userId, metadata = {}) {
    try {
      const fileName = this.storageService.generateFileName(contentType, metadata.description || 'image', userId);
      
      const uploadResult = await this.storageService.uploadBase64Image(
        base64Data,
        fileName,
        {
          contentType,
          userId,
          generatedAt: new Date().toISOString(),
          ...metadata
        }
      );

      // Save to database
      const contentGeneration = await prisma.contentGeneration.create({
        data: {
          userId,
          contentType,
          generationMethod: metadata.generationMethod || 'ai',
          parameters: metadata.parameters || {},
          status: 'completed',
          filename: uploadResult.fileName,
          fileUrl: uploadResult.url,
          fileSize: uploadResult.size,
          thumbnailUrl: uploadResult.url, // Use same URL for images
          pageCount: 1,
          difficultyLevel: metadata.difficultyLevel || null,
          targetAge: metadata.targetAge || null,
          completedAt: new Date()
        }
      });

      await this.createSearchIndex(contentGeneration, metadata);

      return {
        success: true,
        contentId: contentGeneration.id,
        fileUrl: uploadResult.url,
        thumbnailUrl: uploadResult.url,
        fileName: uploadResult.fileName,
        fileSize: uploadResult.size,
        contentType
      };

    } catch (error) {
      console.error('❌ Failed to save base64 image:', error);
      throw new Error(`Failed to save image: ${error.message}`);
    }
  }

  async getContent(contentId, userId = null) {
    try {
      const content = await prisma.contentGeneration.findUnique({
        where: { id: contentId },
        include: {
          user: {
            select: { id: true, email: true }
          },
          contentSearchIndex: true,
          contentRatings: {
            select: {
              rating: true,
              reviewText: true,
              createdAt: true
            }
          }
        }
      });

      if (!content) {
        throw new Error('Content not found');
      }

      // Check if user has access (own content or public content)
      if (userId && content.userId !== userId) {
        // Could add additional access control logic here
        // For now, allow access to all content
      }

      return {
        success: true,
        content: {
          id: content.id,
          contentType: content.contentType,
          fileUrl: content.fileUrl,
          thumbnailUrl: content.thumbnailUrl,
          fileName: content.filename,
          fileSize: content.fileSize,
          createdAt: content.createdAt,
          parameters: content.parameters,
          title: content.contentSearchIndex?.title,
          description: content.contentSearchIndex?.description,
          targetAge: content.targetAge,
          difficultyLevel: content.difficultyLevel,
          ratings: content.contentRatings
        }
      };

    } catch (error) {
      console.error('❌ Failed to get content:', error);
      throw new Error(`Failed to retrieve content: ${error.message}`);
    }
  }

  async deleteContent(contentId, userId) {
    try {
      // Get content to verify ownership
      const content = await prisma.contentGeneration.findUnique({
        where: { id: contentId }
      });

      if (!content) {
        throw new Error('Content not found');
      }

      if (content.userId !== userId) {
        throw new Error('Unauthorized: You can only delete your own content');
      }

      // Delete file from storage
      if (content.filename) {
        await this.storageService.deleteFile(content.filename);
      }

      // Delete from database (cascade will handle related records)
      await prisma.contentGeneration.delete({
        where: { id: contentId }
      });

      console.log(`🗑️ Content deleted: ${contentId}`);

      return {
        success: true,
        message: 'Content deleted successfully'
      };

    } catch (error) {
      console.error('❌ Failed to delete content:', error);
      throw new Error(`Failed to delete content: ${error.message}`);
    }
  }

  async getUserContent(userId, options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        contentType = null,
        sortBy = 'createdAt',
        sortOrder = 'desc'
      } = options;

      const skip = (page - 1) * limit;

      const where = { userId };
      if (contentType) {
        where.contentType = contentType;
      }

      const orderBy = { [sortBy]: sortOrder };

      const [content, totalCount] = await Promise.all([
        prisma.contentGeneration.findMany({
          where,
          orderBy,
          skip,
          take: limit,
          include: {
            contentSearchIndex: {
              select: {
                title: true,
                description: true
              }
            }
          }
        }),
        prisma.contentGeneration.count({ where })
      ]);

      const transformedContent = content.map(item => ({
        id: item.id,
        contentType: item.contentType,
        fileUrl: item.fileUrl,
        thumbnailUrl: item.thumbnailUrl,
        fileName: item.filename,
        fileSize: item.fileSize,
        createdAt: item.createdAt,
        title: item.contentSearchIndex?.title,
        description: item.contentSearchIndex?.description,
        targetAge: item.targetAge,
        difficultyLevel: item.difficultyLevel
      }));

      return {
        success: true,
        content: transformedContent,
        pagination: {
          page,
          limit,
          totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      };

    } catch (error) {
      console.error('❌ Failed to get user content:', error);
      throw new Error(`Failed to retrieve user content: ${error.message}`);
    }
  }

  // Cleanup methods
  async cleanupOldContent(retentionDays = 365) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

      // Get old content to delete files first
      const oldContent = await prisma.contentGeneration.findMany({
        where: {
          createdAt: {
            lt: cutoffDate
          }
        },
        select: {
          id: true,
          filename: true
        }
      });

      // Delete files from storage
      for (const content of oldContent) {
        if (content.filename) {
          try {
            await this.storageService.deleteFile(content.filename);
          } catch (error) {
            console.error(`Failed to delete file ${content.filename}:`, error);
          }
        }
      }

      // Delete database records
      const deleteResult = await prisma.contentGeneration.deleteMany({
        where: {
          createdAt: {
            lt: cutoffDate
          }
        }
      });

      console.log(`🧹 Cleaned up ${deleteResult.count} old content items`);

      return {
        success: true,
        deletedCount: deleteResult.count
      };

    } catch (error) {
      console.error('❌ Failed to cleanup old content:', error);
      throw new Error(`Failed to cleanup content: ${error.message}`);
    }
  }
}