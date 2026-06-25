const express = require('express')
const router = express.Router()
const categoryController = require('../controllers/categoryController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/list', categoryController.getCategoryList)
router.get('/tree', categoryController.getCategoryTree)

router.post('/', authRequired, adminRequired, categoryController.createCategory)
router.put('/:id', authRequired, adminRequired, categoryController.updateCategory)
router.delete('/:id', authRequired, adminRequired, categoryController.deleteCategory)

module.exports = router
