const express = require('express')
const router = express.Router()
const adminController = require('../controllers/adminController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/dashboard', authRequired, adminRequired, adminController.getDashboardStats)
router.get('/users', authRequired, adminRequired, adminController.getUserList)
router.put('/users/:id/status', authRequired, adminRequired, adminController.updateUserStatus)
router.get('/submissions', authRequired, adminRequired, adminController.getSubmissionList)
router.put('/submissions/:id/review', authRequired, adminRequired, adminController.reviewSubmission)

module.exports = router
