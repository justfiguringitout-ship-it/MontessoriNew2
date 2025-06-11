import express from 'express';
import {
  getCollections,
  getCollectionById,
  createCollection,
  addItemToCollection,
  removeItemFromCollection,
} from '../controllers/collectionsController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All collections routes are protected
router.use(authenticateToken);

router.route('/')
  .get(getCollections)
  .post(createCollection);

router.route('/:id')
  .get(getCollectionById);

router.route('/:collectionId/items')
  .post(addItemToCollection);

router.route('/:collectionId/items/:itemId')
  .delete(removeItemFromCollection);

export default router; 