const express = require('express')

const {
  register,
  login,
  currentUser,
  getUsers,
  verify,
  getImage,
  adminLogin,
} = require('../controllers/userController')
const { protect, admin } = require('../middleware/authMiddleware')

const router = express.Router()

router.route('/register').post(register)
router.route('/login').post(login)
router.route('/admin/login').post(adminLogin)
router.route('/current_user').get(protect, currentUser)
router.route('/get_users').get(protect, getUsers)
router.route('/get_image').get(protect, getImage)
router.route('/verify/:id').put(protect, admin, verify)

module.exports = router
