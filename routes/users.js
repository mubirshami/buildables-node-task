const express = require('express');
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats
} = require('../controllers/userController');

const { authenticateToken, requireAdmin } = require('../middleware/auth');
const { validateObjectId, validatePagination } = require('../middleware/validation');

router.use(authenticateToken);

router.get('/', requireAdmin, validatePagination, getAllUsers);
router.get('/stats', requireAdmin, getUserStats);
router.get('/:id', requireAdmin, validateObjectId, getUserById);
router.put('/:id', requireAdmin, validateObjectId, updateUser);
router.delete('/:id', requireAdmin, validateObjectId, deleteUser);

module.exports = router;
