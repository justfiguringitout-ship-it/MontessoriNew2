import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Rate a piece of content
export const rateContent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rating, reviewText } = req.body;
    const userId = req.user.id;

    if (typeof rating !== 'number' || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be a number between 1 and 5.' });
    }

    const newRating = await prisma.contentRating.upsert({
      where: {
        contentId_userId: {
          contentId: id,
          userId,
        },
      },
      update: { rating, reviewText },
      create: {
        contentId: id,
        userId,
        rating,
        reviewText,
      },
    });

    res.status(201).json(newRating);
  } catch (error) {
    next(error);
  }
};

// Flag a piece of content for moderation
export const flagContent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { flagReason, flagDescription } = req.body;
    const userId = req.user.id;

    if (!flagReason) {
      return res.status(400).json({ error: 'A reason is required to flag content.' });
    }

    const newFlag = await prisma.contentFlag.create({
      data: {
        contentId: id,
        userId,
        flagReason,
        flagDescription,
      },
    });

    res.status(201).json(newFlag);
  } catch (error) {
    // Handle cases where the user has already flagged this content for the same reason
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'You have already flagged this content for the same reason.' });
    }
    next(error);
  }
};

// Search for content
export const searchContent = async (req, res, next) => {
  try {
    const { q, contentType, targetAge, difficulty, tag, scope = 'personal' } = req.query;
    const where = {};

    // Scope the search
    if (scope === 'personal') {
      // This assumes the route is protected and req.user is available
      if (!req.user) return res.status(401).json({ error: 'Authentication required for personal search.' });
      where.userId = req.user.id;
    } else { // 'public'
      where.isPublic = true;
    }

    if (q) {
      where.OR = [
        { contentSearchIndex: { title: { contains: q, mode: 'insensitive' } } },
        { contentSearchIndex: { description: { contains: q, mode: 'insensitive' } } },
        { contentSearchIndex: { searchableText: { contains: q, mode: 'insensitive' } } },
      ];
    }

    if (contentType) {
      where.contentType = contentType;
    }
    if (targetAge) {
      where.targetAge = parseInt(targetAge);
    }
    if (difficulty) {
      where.difficultyLevel = difficulty;
    }
    if (tag) {
      where.tags = { has: tag };
    }

    const results = await prisma.contentGeneration.findMany({
      where,
      take: 50, // Limit results
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(results);
  } catch (error) {
    next(error);
  }
}; 