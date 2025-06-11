import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all collections for the authenticated user
export const getCollections = async (req, res, next) => {
  try {
    const collections = await prisma.userCollection.findMany({
      where: { userId: req.user.id },
      include: { _count: { select: { collectionItems: true } } },
    });
    res.status(200).json(collections);
  } catch (error) {
    next(error);
  }
};

// Get a single collection by ID
export const getCollectionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const collection = await prisma.userCollection.findFirst({
      where: { id, userId: req.user.id },
      include: { collectionItems: { include: { content: true } } },
    });

    if (!collection) {
      return res.status(404).json({ error: 'Collection not found.' });
    }
    res.status(200).json(collection);
  } catch (error) {
    next(error);
  }
};

// Create a new collection
export const createCollection = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Collection name is required.' });
    }

    const newCollection = await prisma.userCollection.create({
      data: {
        name,
        description,
        userId: req.user.id,
      },
    });
    res.status(201).json(newCollection);
  } catch (error) {
    next(error);
  }
};

// Add an item to a collection
export const addItemToCollection = async (req, res, next) => {
  try {
    const { collectionId } = req.params;
    const { contentId } = req.body;

    // Verify the collection belongs to the user
    const collection = await prisma.userCollection.findFirst({
      where: { id: collectionId, userId: req.user.id },
    });
    if (!collection) {
      return res.status(404).json({ error: 'Collection not found.' });
    }

    const newItem = await prisma.collectionItem.create({
      data: {
        collectionId,
        contentId,
      },
    });
    res.status(201).json(newItem);
  } catch (error) {
    // Handle case where item is already in the collection
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'This item is already in the collection.' });
    }
    next(error);
  }
};

// Remove an item from a collection
export const removeItemFromCollection = async (req, res, next) => {
  try {
    const { collectionId, itemId } = req.params;

    // Verify the collection belongs to the user before deleting an item from it
    const collection = await prisma.userCollection.findFirst({
      where: { id: collectionId, userId: req.user.id },
    });
    if (!collection) {
      return res.status(404).json({ error: 'Collection not found.' });
    }

    await prisma.collectionItem.delete({
      where: { id: itemId },
    });

    res.status(204).send(); // No content
  } catch (error) {
    next(error);
  }
}; 