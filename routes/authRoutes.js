const express = require('express');
const { register, login } = require('../controllers/authController');
const router = express.Router();

router.post('/register', register); // creates reader by default
router.post('/login', login);

module.exports = router;
