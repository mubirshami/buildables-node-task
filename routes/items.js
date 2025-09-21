const express = require('express');
const router = express.Router();

const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getItemsByCategory,
  searchItems,
  getUserItems
} = require('../controllers/itemController');

const { authenticateToken, optionalAuth } = require('../middleware/auth');
const {
  validateItemCreation,
  validateItemUpdate,
  validateObjectId,
  validatePagination
} = require('../middleware/validation');

router.get('/', optionalAuth, validatePagination, getAllItems);
router.get('/search', optionalAuth, validatePagination, searchItems);
router.get('/category/:category', optionalAuth, validatePagination, getItemsByCategory);
router.get('/:id', optionalAuth, validateObjectId, getItemById);

router.post('/', authenticateToken, validateItemCreation, createItem);
router.put('/:id', authenticateToken, validateObjectId, validateItemUpdate, updateItem);
router.delete('/:id', authenticateToken, validateObjectId, deleteItem);
router.get('/user/my-items', authenticateToken, validatePagination, getUserItems);

module.exports = router;
