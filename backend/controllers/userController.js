const jwt = require('jsonwebtoken')
const asyncHandler = require('express-async-handler')
const bcrypt = require('bcrypt')
const crypto = require('crypto')
const User = require('../models/userModal')

// ------------------------------
// Generate JWT Token
// ------------------------------
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  })
}

// ------------------------------
// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
// ------------------------------
const register = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    password,
    address,
    identificationType,
    balance = 0,
    moneyReceived = 0,
    moneySend = 0,
    requestReceived = 0,
  } = req.body

  if (!name || !email || !password || !phone || !address || !identificationType) {
    return res.status(400).json({ message: 'All required fields must be provided' })
  }

  const normalizedEmail = email.toLowerCase().trim()
  const normalizedPhone = phone.toString().trim()

  const isStrongPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password)

  if (!isStrongPassword) {
    return res.status(400).json({
      message:
        'Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character',
    })
  }

  const userExists = await User.findOne({
    $or: [{ email: normalizedEmail }, { phone: normalizedPhone }],
  })

  if (userExists) {
    return res.status(409).json({ message: 'User with this email or phone already exists' })
  }

  const salt = await bcrypt.genSalt(12)
  const hashedPassword = await bcrypt.hash(password, salt)

  const identificationNumber = crypto
    .createHash('sha256')
    .update(normalizedEmail + Date.now())
    .digest('hex')
    .substring(0, 12)

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    phone: normalizedPhone,
    address: address.trim(),
    identificationType,
    identificationNumber,
    balance,
    moneySend,
    moneyReceived,
    requestReceived,
    isAdmin: false,
    isVerified: true,
  })

  if (!user) {
    return res.status(500).json({ message: 'Failed to create user' })
  }

  const { password: pwd, ...userData } = user.toObject()

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      ...userData,
      token: generateToken(user._id),
    },
  })
})

// ------------------------------
// @desc    User login
// @route   POST /api/users/login
// @access  Public
// ------------------------------
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() })
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })
  if (user.isAdmin) {
    return res.status(401).json({ message: 'You have enter wrong Details.' })
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' })

  const { password: pwd, ...userData } = user.toObject()

  res.status(200).json({
    ...userData,
    token: generateToken(user._id),
  })
})

// ------------------------------
// @desc    Admin login
// @route   POST /api/users/admin-login
// @access  Public
// ------------------------------
const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const admin = await User.findOne({ email: email.toLowerCase().trim(), isAdmin: true })
  if (!admin) return res.status(401).json({ message: 'Invalid admin credentials' })

  const isMatch = await bcrypt.compare(password, admin.password)
  if (!isMatch) return res.status(401).json({ message: 'Invalid admin credentials' })

  const { password: pwd, ...adminData } = admin.toObject()

  res.status(200).json({
    ...adminData,
    token: generateToken(admin._id),
  })
})

// ------------------------------
// @desc    Get current user
// @route   GET /api/users/current
// @access  Protected
// ------------------------------
const currentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    _id: req.user._id,
    email: req.user.email,
    name: req.user.name,
    isAdmin: req.user.isAdmin,
  })
})

// ------------------------------
// @desc    Get all users (except self)
// @route   GET /api/users/get_users
// @access  Protected
// ------------------------------
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find()
  const otherUsers = users.filter(u => u._id.toString() !== req.user._id.toString())

  if (!otherUsers || otherUsers.length === 0) {
    return res.status(404).json({ message: 'No other users found' })
  }

  res.status(200).json(otherUsers)
})

// ------------------------------
// @desc    Verify user
// @route   PUT /api/users/verify/:id
// @access  Protected
// ------------------------------
const verify = asyncHandler(async (req, res) => {
  const { isVerified } = req.body
  const user = await User.findByIdAndUpdate(req.params.id, { isVerified }, { new: true })

  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }

  res.status(200).json({
    _id: user._id,
    name: user.name,
    isVerified: user.isVerified,
  })
})

// ------------------------------
// @desc    Get uploaded user image
// @route   GET /api/users/get_image
// @access  Protected
// ------------------------------
const getImage = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
  if (!user?.image) return res.status(404).json({ message: 'No user image found' })

  res.status(200).json(user.image)
})

module.exports = {
  register,
  login,
  adminLogin, // ✅ Admin login exported
  currentUser,
  getUsers,
  verify,
  getImage,
}
