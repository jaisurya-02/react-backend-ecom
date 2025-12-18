const express = require('express');
const { registerUser , loginUser, registerAdmin } = require('../controller/authController');
const router = express.Router();    

router.post('/register', registerUser);
router.post('/register-admin', registerAdmin);
router.post('/login', loginUser);

module.exports = router;