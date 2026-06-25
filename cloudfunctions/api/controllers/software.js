const { getDb } = require('../utils/db')
const { success, error } = require('../utils/auth')

const db = getDb()
const _ = db.command

async function getHotSoftware(params) {
  const limit = parseInt(params.limit) || 10

  const res = await db.collection('softwares')
    .where({ status: 1 })
    .orderBy('download_count', 'desc')
    .limit(limit)
    .get()

  return success(res.data)
}

async function getNewestSoftware(params) {
  const limit = parseInt(params.limit) || 10

  const res = await db.collection('softwares')
    .where({ status: 1 })
    .orderBy('_id', 'desc')
    .limit(limit)
    .get()

  return success(res.data)
}

async function getFeaturedSoftware(params) {
  const limit = parseInt(params.limit) || 10

  const res = await db.collection('softwares')
    .where({ status: 1, is_featured: 1 })
    .orderBy('_id', 'desc')
    .limit(limit)
    .get()

  return success(res.data)
}

async function getSoftwareList(params) {
  const page = parseInt(params.page) || 1
  const page_size = parseInt(params.page_size) || 20

  let query = {}
  if (params.category_id) {
    query.category_id = parseInt(params.category_id)
  }
  if (params.status !== undefined && params.status !== '') {
    query.status = parseInt(params.status)
  } else {
    query.status = 1
  }

  let res
  let totalRes

  if (params.keyword) {
    const kw = params.keyword
    const reg = new RegExp(kw, 'i')
    res = await db.collection('softwares')
      .where(_.and([
        query,
        _.or([
          { name: reg },
          { description: reg }
        ])
      ]))
      .orderBy('_id', 'desc')
      .skip((page - 1) * page_size)
      .limit(page_size)
      .get()

    const countRes = await db.collection('softwares')
      .where(_.and([
        query,
        _.or([
          { name: reg },
          { description: reg }
        ])
      ]))
      .count()
    totalRes = countRes.total
  } else {
    res = await db.collection('softwares')
      .where(query)
      .orderBy('_id', 'desc')
      .skip((page - 1) * page_size)
      .limit(page_size)
      .get()

    const countRes = await db.collection('softwares')
      .where(query)
      .count()
    totalRes = countRes.total
  }

  return success({
    list: res.data,
    total: totalRes,
    page,
    page_size
  })
}

async function getSoftwareDetail(id) {
  const res = await db.collection('softwares').doc(id).get()

  if (!res.data) {
    return error('软件不存在', 404)
  }

  await db.collection('softwares').doc(id).update({
    view_count: _.inc(1)
  })

  return success(res.data)
}

async function createSoftware(body) {
  const now = new Date()
  const software = {
    name: body.name,
    slug: body.slug || '',
    version: body.version || '',
    size: body.size || '',
    category_id: body.category_id || 0,
    description: body.description || '',
    features: body.features || [],
    screenshots: body.screenshots || [],
    download_url: body.download_url || '',
    download_count: 0,
    view_count: 0,
    rating: 0,
    rating_count: 0,
    status: body.status !== undefined ? body.status : 1,
    is_featured: body.is_featured || 0,
    seo_title: body.seo_title || '',
    seo_keywords: body.seo_keywords || '',
    seo_description: body.seo_description || '',
    create_time: now,
    update_time: now
  }

  const res = await db.collection('softwares').add(software)

  return success({ id: res.id, ...software })
}

async function updateSoftware(id, body) {
  const updateData = {
    update_time: new Date()
  }

  const allowedFields = ['name', 'slug', 'version', 'size', 'category_id',
    'description', 'features', 'screenshots', 'download_url',
    'status', 'is_featured', 'seo_title', 'seo_keywords', 'seo_description']

  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      updateData[field] = body[field]
    }
  }

  await db.collection('softwares').doc(id).update(updateData)

  return success(null)
}

async function deleteSoftware(id) {
  await db.collection('softwares').doc(id).remove()
  return success(null)
}

async function recordDownload(id) {
  const res = await db.collection('softwares').doc(id).get()
  if (!res.data) {
    return error('软件不存在', 404)
  }

  await db.collection('softwares').doc(id).update({
    download_count: _.inc(1)
  })

  return success({
    download_url: res.data.download_url
  })
}

module.exports = {
  getHotSoftware,
  getNewestSoftware,
  getFeaturedSoftware,
  getSoftwareList,
  getSoftwareDetail,
  createSoftware,
  updateSoftware,
  deleteSoftware,
  recordDownload
}
