const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')
const { authRequired } = require('../middleware/auth')

router.post('/register', authController.register)
router.post('/login', authController.login)
router.get('/profile', authRequired, authController.getProfile)
router.put('/profile', authRequired, authController.updateProfile)

module.exports = router
