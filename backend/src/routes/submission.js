const express = require('express')
const router = express.Router()
const submissionController = require('../controllers/submissionController')
const { authRequired } = require('../middleware/auth')

router.get('/my', authRequired, submissionController.getMySubmissions)
router.post('/', authRequired, submissionController.createSubmission)

module.exports = router
