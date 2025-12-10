const express = require('express');
const auth = require('../middleware/auth');
const { allowRoles } = require('../middleware/allowRoles');
const { createCategory, listCategories, updateCategory, deleteCategory } = require('../controllers/categoryController');

const router = express.Router();

router.post('/', auth, allowRoles('admin'), createCategory);
router.get('/', listCategories);
router.put('/:id', auth, allowRoles('admin'), updateCategory);
router.delete('/:id', auth, allowRoles('admin'), deleteCategory);

module.exports = router;
