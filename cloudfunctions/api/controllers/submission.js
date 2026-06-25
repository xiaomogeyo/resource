const { getDb } = require('../utils/db')
const { success, error } = require('../utils/auth')

const db = getDb()

async function getSubmissionList(params) {
  const page = parseInt(params.page) || 1
  const page_size = parseInt(params.page_size) || 20

  let query = {}
  if (params.status !== undefined && params.status !== '') {
    query.status = parseInt(params.status)
  }

  const res = await db.collection('submissions')
    .where(query)
    .orderBy('_id', 'desc')
    .skip((page - 1) * page_size)
    .limit(page_size)
    .get()

  const countRes = await db.collection('submissions')
    .where(query)
    .count()

  return success({
    list: res.data,
    total: countRes.total,
    page,
    page_size
  })
}

async function createSubmission(body, user) {
  if (!user) {
    return error('请先登录', 401)
  }

  if (!body.software_name || !body.download_url) {
    return error('参数不完整')
  }

  const now = new Date()
  const submission = {
    software_name: body.software_name,
    version: body.version || '',
    user_id: user.id,
    user: {
      id: user.id,
      username: user.username
    },
    description: body.description || '',
    download_url: body.download_url,
    status: 0,
    create_time: now
  }

  const res = await db.collection('submissions').add(submission)
  return success({ id: res.id, ...submission })
}

async function reviewSubmission(id, body) {
  const updateData = {
    status: body.status,
    review_time: new Date()
  }

  if (body.review_remark) {
    updateData.review_remark = body.review_remark
  }

  await db.collection('submissions').doc(id).update(updateData)
  return success(null)
}

module.exports = {
  getSubmissionList,
  createSubmission,
  reviewSubmission
}
