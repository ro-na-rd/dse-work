const express = require('express');
const auth = require('../middleware/auth');
const { allowRoles, isAuthorOrAdmin } = require('../middleware/allowRoles');
const {
  createPost,
  listPosts,
  getPostById,
  updatePost,
  deletePost
} = require('../controllers/postController');

const router = express.Router();

// Create
router.post('/', auth, isAuthorOrAdmin, createPost);

// Read all
router.get('/', auth, isAuthorOrAdmin, listPosts);

// Read single
router.get('/:id', auth, isAuthorOrAdmin, getPostById);

// Update
router.put('/:id', auth, isAuthorOrAdmin, updatePost);

// Delete
router.delete('/:id', auth, isAuthorOrAdmin, deletePost);

module.exports = router;
