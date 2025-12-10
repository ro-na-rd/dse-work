const express = require('express');
const auth = require('../middleware/auth');
const { allowRoles } = require('../middleware/allowRoles');
const { createTag, listTags, updateTag, deleteTag } = require('../controllers/tagController');

const router = express.Router();

router.post('/', auth, allowRoles('admin'), createTag);
router.get('/', listTags); // public list
router.put('/:id', auth, allowRoles('admin'), updateTag);
router.delete('/:id', auth, allowRoles('admin'), deleteTag);

module.exports = router;
