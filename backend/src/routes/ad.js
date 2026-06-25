const express = require('express')
const router = express.Router()
const adController = require('../controllers/adController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/active', adController.getActiveAds)

router.get('/list', authRequired, adminRequired, adController.getAdList)
router.post('/', authRequired, adminRequired, adController.createAd)
router.put('/:id', authRequired, adminRequired, adController.updateAd)
router.delete('/:id', authRequired, adminRequired, adController.deleteAd)

module.exports = router
