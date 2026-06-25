const { Category } = require('../models')

async function getCategoryList(req, res) {
  const categories = await Category.findAll({
    where: { status: 1 },
    order: [['sort', 'ASC'], ['id', 'ASC']]
  })
  
  res.json({ code: 200, data: categories })
}

async function getCategoryTree(req, res) {
  const categories = await Category.findAll({
    order: [['sort', 'ASC'], ['id', 'ASC']]
  })
  
  function buildTree(parentId = 0) {
    return categories
      .filter(c => c.parent_id === parentId)
      .map(c => ({
        ...c.toJSON(),
        children: buildTree(c.id)
      }))
  }
  
  res.json({ code: 200, data: buildTree(0) })
}

async function createCategory(req, res) {
  const { name, slug, parent_id = 0, icon = '', sort = 0, status = 1 } = req.body
  
  if (!name || !slug) {
    return res.status(400).json({ code: 400, message: '分类名称和标识不能为空' })
  }
  
  const existing = await Category.findOne({ where: { slug } })
  if (existing) {
    return res.status(400).json({ code: 400, message: '分类标识已存在' })
  }
  
  const category = await Category.create({ name, slug, parent_id, icon, sort, status })
  res.json({ code: 200, message: '创建成功', data: category })
}

async function updateCategory(req, res) {
  const { id } = req.params
  const category = await Category.findByPk(id)
  
  if (!category) {
    return res.status(404).json({ code: 404, message: '分类不存在' })
  }
  
  const { name, slug, parent_id, icon, sort, status } = req.body
  if (name !== undefined) category.name = name
  if (slug !== undefined) category.slug = slug
  if (parent_id !== undefined) category.parent_id = parent_id
  if (icon !== undefined) category.icon = icon
  if (sort !== undefined) category.sort = sort
  if (status !== undefined) category.status = status
  
  await category.save()
  res.json({ code: 200, message: '更新成功', data: category })
}

async function deleteCategory(req, res) {
  const { id } = req.params
  const category = await Category.findByPk(id)
  
  if (!category) {
    return res.status(404).json({ code: 404, message: '分类不存在' })
  }
  
  await category.destroy()
  res.json({ code: 200, message: '删除成功' })
}

module.exports = {
  getCategoryList,
  getCategoryTree,
  createCategory,
  updateCategory,
  deleteCategory
}
