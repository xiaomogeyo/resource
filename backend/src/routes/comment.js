const express = require('express')
const router = express.Router()
const commentController = require('../controllers/commentController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/list', commentController.getCommentList)
router.post('/', authRequired, commentController.createComment)
router.put('/:id/status', authRequired, adminRequired, commentController.updateCommentStatus)
router.delete('/:id', authRequired, adminRequired, commentController.deleteComment)

module.exports = router
