const express = require('express');
const auth = require('../middleware/auth');
const { allowRoles } = require('../middleware/allowRoles');
const { createUserByAdmin } = require('../controllers/userController');
const { registerUser } = require('../controllers/userController');
const router = express.Router();

// Admin manages users (create authors, etc.)
router.post('/', auth, allowRoles('admin'), createUserByAdmin);
router.get('/', auth, allowRoles('admin'), listUsers);
router.patch('/:id/role', auth, allowRoles('admin'), updateUserRole);
router.delete('/:id', auth, allowRoles('admin'), deleteUser);
router.post('/register', registerUser);




module.exports = router;
git 