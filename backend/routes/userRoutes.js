const express = require('express');
const {
  signup,
  signin,
  getUserProfile,
  toggleLike,
  recordHistory,
  recordTransaction
} = require('../controller/userController');

const router = express.Router();

// 1. Account Creation (Sign Up with password verification)
router.post('/signup', signup);
router.post('/createUser', signup); // backward compatibility with React form

// 2. Account Login (Sign In with password check)
router.post('/signin', signin);
router.post('/login', signin);

// 3. User Profile (Reads likes, history, transactions from MongoDB)
router.get('/profile', getUserProfile);
router.get('/getUser', getUserProfile);

// 4. Update User Data stored in MongoDB
router.post('/likes', toggleLike);
router.post('/history', recordHistory);
router.post('/transactions', recordTransaction);

module.exports = router;
