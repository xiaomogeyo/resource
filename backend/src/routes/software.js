const express = require('express')
const router = express.Router()
const softwareController = require('../controllers/softwareController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/list', softwareController.getSoftwareList)
router.get('/featured', softwareController.getFeaturedSoftware)
router.get('/newest', softwareController.getNewestSoftware)
router.get('/hot', softwareController.getHotSoftware)
router.get('/:id', softwareController.getSoftwareById)
router.get('/:id/related', softwareController.getRelatedSoftware)
router.post('/:id/download', softwareController.incrementDownload)

router.post('/', authRequired, adminRequired, softwareController.createSoftware)
router.put('/:id', authRequired, adminRequired, softwareController.updateSoftware)
router.delete('/:id', authRequired, adminRequired, softwareController.deleteSoftware)
router.post('/batch/delete', authRequired, adminRequired, softwareController.batchDeleteSoftware)
router.post('/batch/status', authRequired, adminRequired, softwareController.batchUpdateStatus)

module.exports = router
