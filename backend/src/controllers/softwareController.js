const { Op } = require('sequelize')
const { Software, Category } = require('../models')

async function getSoftwareList(req, res) {
  const {
    page = 1,
    page_size = 20,
    category_id,
    keyword,
    sort = 'create_time',
    order = 'desc',
    status
  } = req.query
  
  const where = {}
  
  if (category_id) {
    where.category_id = category_id
  }
  
  if (status !== undefined) {
    where.status = status
  } else {
    where.status = 1
  }
  
  if (keyword) {
    where[Op.or] = [
      { name: { [Op.like]: `%${keyword}%` } },
      { description: { [Op.like]: `%${keyword}%` } }
    ]
  }
  
  const validSorts = ['create_time', 'download_count', 'view_count', 'rating']
  const sortField = validSorts.includes(sort) ? sort : 'create_time'
  const orderDirection = order === 'asc' ? 'ASC' : 'DESC'
  
  const { count, rows } = await Software.findAndCountAll({
    where,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }],
    order: [[sortField, orderDirection]],
    limit: parseInt(page_size),
    offset: (parseInt(page) - 1) * parseInt(page_size)
  })
  
  res.json({
    code: 200,
    data: {
      list: rows,
      total: count,
      page: parseInt(page),
      page_size: parseInt(page_size)
    }
  })
}

async function getSoftwareById(req, res) {
  const { id } = req.params
  
  let software
  if (isNaN(id)) {
    software = await Software.findOne({
      where: { slug: id, status: 1 },
      include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }]
    })
  } else {
    software = await Software.findByPk(id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }]
    })
  }
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.increment('view_count')
  
  res.json({ code: 200, data: software })
}

async function getFeaturedSoftware(req, res) {
  const { limit = 6 } = req.query
  
  const software = await Software.findAll({
    where: { is_featured: 1, status: 1 },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    order: [['id', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: software })
}

async function getNewestSoftware(req, res) {
  const { limit = 10 } = req.query
  
  const software = await Software.findAll({
    where: { status: 1 },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    order: [['create_time', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: software })
}

async function getHotSoftware(req, res) {
  const { limit = 10 } = req.query
  
  const software = await Software.findAll({
    where: { status: 1 },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    order: [['download_count', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: software })
}

async function incrementDownload(req, res) {
  const { id } = req.params
  const software = await Software.findByPk(id)
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.increment('download_count')
  res.json({ code: 200, message: 'ok' })
}

async function getRelatedSoftware(req, res) {
  const { id } = req.params
  const { limit = 6 } = req.query
  
  const software = await Software.findByPk(id)
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  const related = await Software.findAll({
    where: {
      category_id: software.category_id,
      status: 1,
      id: { [Op.ne]: id }
    },
    order: [['download_count', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: related })
}

async function createSoftware(req, res) {
  const softwareData = req.body
  
  if (!softwareData.name || !softwareData.slug || !softwareData.category_id) {
    return res.status(400).json({ code: 400, message: '请填写必填信息' })
  }
  
  const existing = await Software.findOne({ where: { slug: softwareData.slug } })
  if (existing) {
    return res.status(400).json({ code: 400, message: '软件标识已存在' })
  }
  
  const software = await Software.create(softwareData)
  res.json({ code: 200, message: '创建成功', data: software })
}

async function updateSoftware(req, res) {
  const { id } = req.params
  const software = await Software.findByPk(id)
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.update(req.body)
  res.json({ code: 200, message: '更新成功', data: software })
}

async function deleteSoftware(req, res) {
  const { id } = req.params
  const software = await Software.findByPk(id)
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.destroy()
  res.json({ code: 200, message: '删除成功' })
}

async function batchDeleteSoftware(req, res) {
  const { ids } = req.body
  
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ code: 400, message: '请选择要删除的软件' })
  }
  
  await Software.destroy({ where: { id: ids } })
  res.json({ code: 200, message: '批量删除成功' })
}

async function batchUpdateStatus(req, res) {
  const { ids, status } = req.body
  
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ code: 400, message: '请选择要操作的软件' })
  }
  
  await Software.update({ status }, { where: { id: ids } })
  res.json({ code: 200, message: '操作成功' })
}

module.exports = {
  getSoftwareList,
  getSoftwareById,
  getFeaturedSoftware,
  getNewestSoftware,
  getHotSoftware,
  incrementDownload,
  getRelatedSoftware,
  createSoftware,
  updateSoftware,
  deleteSoftware,
  batchDeleteSoftware,
  batchUpdateStatus
}
