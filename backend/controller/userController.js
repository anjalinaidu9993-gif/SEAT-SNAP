const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'seatsnap_secret_key_2026';

const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, JWT_SECRET, { expiresIn: '7d' });
};

// 1. SIGN UP (First time user creates account with Password Verification)
exports.signup = async (req, res) => {
  try {
    const { firstName, lastName, email, phoneNumber, password, confirmPassword } = req.body;

    // Check all fields
    if (!firstName || !lastName || !email || !phoneNumber || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    // Password verification check
    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match! Please verify your password.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists. Please Sign In.' });
    }

    // Hash password directly here
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password.trim(), salt);

    // Create user in MongoDB with the hashed password
    const newUser = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      phoneNumber: phoneNumber.trim(),
      password: hashedPassword,
      likes: [],
      history: [],
      transactions: []
    });

    const token = generateToken(newUser._id, newUser.role);

    res.status(201).json({
      success: true,
      message: 'Account created successfully in MongoDB database!',
      token,
      user: {
        id: newUser._id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        phoneNumber: newUser.phoneNumber,
        likes: newUser.likes,
        history: newUser.history,
        transactions: newUser.transactions
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. SIGN IN (Existing user logs in with email + password verification)
exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide both email and password.' });
    }

    // Find user in MongoDB
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ success: false, message: 'No account found with this email. Please Sign Up first.' });
    }

    // Verify Password match
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ success: false, message: 'Incorrect password! Please try again.' });
    }

    const token = generateToken(user._id, user.role);

    res.status(200).json({
      success: true,
      message: 'Sign In verified successfully!',
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        likes: user.likes || [] ,
        history: user.history || [],
        transactions: user.transactions || []
      }
    });
  } catch (error) {
    console.error('Signin error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. GET FULL USER PROFILE (Includes Likes, History, Transactions)
exports.getUserProfile = async (req, res) => {
  try {
    const { email, userId } = req.query;
    let query = {};
    if (userId) query._id = userId;
    else if (email) query.email = email.toLowerCase();
    else if (req.user) query._id = req.user._id;

    const user = await User.findOne(query).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User profile not found.' });
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. ADD TO LIKES (Stored in MongoDB)
exports.toggleLike = async (req, res) => {
  try {
    const { email, movieId, title, imageUrl } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const existingIdx = user.likes.findIndex(item => item.movieId === movieId);
    if (existingIdx > -1) {
      user.likes.splice(existingIdx, 1);
    } else {
      user.likes.push({ movieId, title, imageUrl, likedAt: new Date() });
    }

    await user.save();
    res.status(200).json({
      success: true,
      message: existingIdx > -1 ? 'Movie unliked' : 'Movie added to user likes in database',
      likes: user.likes
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. RECORD TO HISTORY (Stored in MongoDB)
exports.recordHistory = async (req, res) => {
  try {
    const { email, movieId, title, imageUrl, action } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    user.history.unshift({ movieId, title, imageUrl, action: action || 'viewed', viewedAt: new Date() });
    if (user.history.length > 50) user.history = user.history.slice(0, 50);

    await user.save();
    res.status(200).json({ success: true, history: user.history });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 6. RECORD TRANSACTION (Stored in MongoDB)
exports.recordTransaction = async (req, res) => {
  try {
    const { email, bookingId, movieTitle, cinemaName, seats, amount, paymentMethod } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    const newTxn = {
      transactionId: 'TXN-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
      bookingId,
      movieTitle,
      cinemaName,
      seats,
      amount,
      paymentStatus: 'successful',
      paymentMethod: paymentMethod || 'Razorpay / UPI',
      createdAt: new Date()
    };

    user.transactions.unshift(newTxn);
    await user.save();

    res.status(201).json({
      success: true,
      message: 'Transaction saved to user profile in MongoDB',
      transaction: newTxn
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
