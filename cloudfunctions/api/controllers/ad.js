const { getDb } = require('../utils/db')
const { success } = require('../utils/auth')

const db = getDb()

async function getActiveAds() {
  const res = await db.collection('ads')
    .where({ status: 1 })
    .orderBy('sort', 'asc')
    .get()

  return success(res.data)
}

async function getAdList() {
  const res = await db.collection('ads')
    .orderBy('sort', 'asc')
    .get()

  return success(res.data)
}

async function createAd(body) {
  const now = new Date()
  const ad = {
    name: body.name,
    position: body.position || '',
    ad_code: body.ad_code || '',
    sort: body.sort || 0,
    status: body.status !== undefined ? body.status : 1,
    create_time: now,
    update_time: now
  }

  const res = await db.collection('ads').add(ad)
  return success({ id: res.id, ...ad })
}

async function updateAd(id, body) {
  const updateData = { update_time: new Date() }
  const allowed = ['name', 'position', 'ad_code', 'sort', 'status']
  for (const f of allowed) {
    if (body[f] !== undefined) updateData[f] = body[f]
  }

  await db.collection('ads').doc(id).update(updateData)
  return success(null)
}

async function deleteAd(id) {
  await db.collection('ads').doc(id).remove()
  return success(null)
}

module.exports = {
  getActiveAds,
  getAdList,
  createAd,
  updateAd,
  deleteAd
}
