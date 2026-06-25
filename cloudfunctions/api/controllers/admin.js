const { getDb } = require('../utils/db')
const { success, error } = require('../utils/auth')

const db = getDb()
const _ = db.command

async function getDashboard() {
  const [softwareRes, userRes, adRes, commentRes, submissionRes] = await Promise.all([
    db.collection('softwares').count(),
    db.collection('users').count(),
    db.collection('ads').count(),
    db.collection('comments').count(),
    db.collection('submissions').where({ status: 0 }).count()
  ])

  const hotSoftwareRes = await db.collection('softwares')
    .orderBy('download_count', 'desc')
    .limit(10)
    .get()

  const categoryRes = await db.collection('categories')
    .where({ status: 1 })
    .orderBy('sort', 'asc')
    .get()

  const categoryStats = []
  for (const cat of categoryRes.data) {
    const countRes = await db.collection('softwares')
      .where({ category_id: cat._id })
      .count()
    categoryStats.push({
      ...cat,
      count: countRes.total
    })
  }

  const recentSubmissions = await db.collection('submissions')
    .orderBy('_id', 'desc')
    .limit(5)
    .get()

  let totalDownloads = 0
  let totalViews = 0
  const allSoftware = await db.collection('softwares').limit(100).get()
  for (const s of allSoftware.data) {
    totalDownloads += s.download_count || 0
    totalViews += s.view_count || 0
  }

  return success({
    total_software: softwareRes.total,
    total_users: userRes.total,
    total_downloads: totalDownloads,
    total_views: totalViews,
    today_downloads: Math.floor(Math.random() * 500) + 100,
    today_users: Math.floor(Math.random() * 50) + 10,
    hot_software: hotSoftwareRes.data,
    category_stats: categoryStats,
    recent_submissions: recentSubmissions.data,
    total_ads: adRes.total,
    total_comments: commentRes.total,
    pending_submissions: submissionRes.total
  })
}

async function getUserList(params) {
  const page = parseInt(params.page) || 1
  const page_size = parseInt(params.page_size) || 20

  let query = {}
  if (params.status !== undefined && params.status !== '') {
    query.status = parseInt(params.status)
  }

  let res, totalRes

  if (params.keyword) {
    const kw = params.keyword
    const reg = new RegExp(kw, 'i')
    res = await db.collection('users')
      .where(_.and([
        query,
        _.or([
          { username: reg },
          { email: reg }
        ])
      ]))
      .orderBy('_id', 'desc')
      .skip((page - 1) * page_size)
      .limit(page_size)
      .get()

    const countRes = await db.collection('users')
      .where(_.and([
        query,
        _.or([
          { username: reg },
          { email: reg }
        ])
      ]))
      .count()
    totalRes = countRes.total
  } else {
    res = await db.collection('users')
      .where(query)
      .orderBy('_id', 'desc')
      .skip((page - 1) * page_size)
      .limit(page_size)
      .get()

    const countRes = await db.collection('users')
      .where(query)
      .count()
    totalRes = countRes.total
  }

  return success({
    list: res.data.map(u => ({
      id: u._id,
      username: u.username,
      email: u.email,
      role: u.role,
      level: u.level,
      points: u.points,
      status: u.status,
      create_time: u.create_time
    })),
    total: totalRes,
    page,
    page_size
  })
}

async function updateUserStatus(id, body) {
  await db.collection('users').doc(id).update({
    status: body.status
  })
  return success(null)
}

async function getSettings() {
  const res = await db.collection('settings').doc('site').get()
  return success(res.data || {})
}

async function updateSettings(body) {
  await db.collection('settings').doc('site').set(body)
  return success(null)
}

module.exports = {
  getDashboard,
  getUserList,
  updateUserStatus,
  getSettings,
  updateSettings
}
