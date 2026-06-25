const { getDb } = require('../utils/db')
const { success, error } = require('../utils/auth')

const db = getDb()
const _ = db.command

async function getCommentList(params) {
  const page = parseInt(params.page) || 1
  const page_size = parseInt(params.page_size) || 20

  let query = {}
  if (params.software_id) {
    query.software_id = params.software_id
  }
  if (params.status !== undefined && params.status !== '') {
    query.status = parseInt(params.status)
  } else {
    query.status = 1
  }

  const res = await db.collection('comments')
    .where(query)
    .orderBy('_id', 'desc')
    .skip((page - 1) * page_size)
    .limit(page_size)
    .get()

  const countRes = await db.collection('comments')
    .where(query)
    .count()

  return success({
    list: res.data,
    total: countRes.total,
    page,
    page_size
  })
}

async function createComment(body, user) {
  if (!user) {
    return error('请先登录', 401)
  }

  if (!body.software_id || !body.content) {
    return error('参数不完整')
  }

  const now = new Date()
  const comment = {
    software_id: body.software_id,
    user_id: user.id,
    user: {
      id: user.id,
      username: user.username
    },
    content: body.content,
    rating: body.rating || 0,
    status: 1,
    create_time: now
  }

  const res = await db.collection('comments').add(comment)
  return success({ id: res.id, ...comment })
}

async function updateCommentStatus(id, body) {
  await db.collection('comments').doc(id).update({
    status: body.status
  })
  return success(null)
}

async function deleteComment(id) {
  await db.collection('comments').doc(id).remove()
  return success(null)
}

module.exports = {
  getCommentList,
  createComment,
  updateCommentStatus,
  deleteComment
}
