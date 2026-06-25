const { getDb } = require('../utils/db')
const { success, error } = require('../utils/auth')

const db = getDb()

async function getCategoryList() {
  const res = await db.collection('categories')
    .where({ status: 1 })
    .orderBy('sort', 'asc')
    .get()

  return success(res.data)
}

async function getAllCategories(params) {
  let query = {}
  if (params.status !== undefined && params.status !== '') {
    query.status = parseInt(params.status)
  }

  const res = await db.collection('categories')
    .where(query)
    .orderBy('sort', 'asc')
    .get()

  return success(res.data)
}

async function createCategory(body) {
  const now = new Date()
  const category = {
    name: body.name,
    slug: body.slug || '',
    sort: body.sort || 0,
    status: body.status !== undefined ? body.status : 1,
    icon: body.icon || '',
    create_time: now,
    update_time: now
  }

  const res = await db.collection('categories').add(category)
  return success({ id: res.id, ...category })
}

async function updateCategory(id, body) {
  const updateData = { update_time: new Date() }
  const allowed = ['name', 'slug', 'sort', 'status', 'icon']
  for (const f of allowed) {
    if (body[f] !== undefined) updateData[f] = body[f]
  }

  await db.collection('categories').doc(id).update(updateData)
  return success(null)
}

async function deleteCategory(id) {
  await db.collection('categories').doc(id).remove()
  return success(null)
}

module.exports = {
  getCategoryList,
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory
}
