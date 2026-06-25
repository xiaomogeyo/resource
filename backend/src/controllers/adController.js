const { AdSlot } = require('../models')

async function getActiveAds(req, res) {
  const ads = await AdSlot.findAll({
    where: { status: 1 },
    order: [['sort', 'ASC']]
  })
  
  const adMap = {}
  ads.forEach(ad => {
    adMap[ad.position] = ad
  })
  
  res.json({ code: 200, data: adMap })
}

async function getAdList(req, res) {
  const ads = await AdSlot.findAll({
    order: [['sort', 'ASC'], ['id', 'ASC']]
  })
  
  res.json({ code: 200, data: ads })
}

async function createAd(req, res) {
  const { name, position, ad_code = '', sort = 0, status = 1 } = req.body
  
  if (!name || !position) {
    return res.status(400).json({ code: 400, message: '请填写完整信息' })
  }
  
  const existing = await AdSlot.findOne({ where: { position } })
  if (existing) {
    return res.status(400).json({ code: 400, message: '位置标识已存在' })
  }
  
  const ad = await AdSlot.create({ name, position, ad_code, sort, status })
  res.json({ code: 200, message: '创建成功', data: ad })
}

async function updateAd(req, res) {
  const { id } = req.params
  const ad = await AdSlot.findByPk(id)
  
  if (!ad) {
    return res.status(404).json({ code: 404, message: '广告位不存在' })
  }
  
  const { name, position, ad_code, sort, status } = req.body
  if (name !== undefined) ad.name = name
  if (position !== undefined) ad.position = position
  if (ad_code !== undefined) ad.ad_code = ad_code
  if (sort !== undefined) ad.sort = sort
  if (status !== undefined) ad.status = status
  
  await ad.save()
  res.json({ code: 200, message: '更新成功', data: ad })
}

async function deleteAd(req, res) {
  const { id } = req.params
  const ad = await AdSlot.findByPk(id)
  
  if (!ad) {
    return res.status(404).json({ code: 404, message: '广告位不存在' })
  }
  
  await ad.destroy()
  res.json({ code: 200, message: '删除成功' })
}

module.exports = { getActiveAds, getAdList, createAd, updateAd, deleteAd }
