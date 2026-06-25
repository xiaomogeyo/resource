const { Comment, User, Software } = require('../models')

async function getCommentList(req, res) {
  const { page = 1, page_size = 20, software_id, status } = req.query
  const where = {}
  
  if (software_id) where.software_id = software_id
  if (status !== undefined) where.status = status
  
  const { count, rows } = await Comment.findAndCountAll({
    where,
    include: [
      { model: User, as: 'user', attributes: ['id', 'username', 'avatar'] },
      { model: Software, as: 'software', attributes: ['id', 'name'] }
    ],
    order: [['id', 'DESC']],
    limit: parseInt(page_size),
    offset: (parseInt(page) - 1) * parseInt(page_size)
  })
  
  res.json({
    code: 200,
    data: { list: rows, total: count, page: parseInt(page), page_size: parseInt(page_size) }
  })
}

async function createComment(req, res) {
  const { software_id, content, rating } = req.body
  
  if (!software_id || !content) {
    return res.status(400).json({ code: 400, message: '请填写完整信息' })
  }
  
  const software = await Software.findByPk(software_id)
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  const comment = await Comment.create({
    software_id,
    user_id: req.user.id,
    content,
    rating: rating || 5,
    status: 1
  })
  
  if (rating) {
    const totalRating = (software.rating * software.rating_count + rating) / (software.rating_count + 1)
    software.rating = Math.round(totalRating * 10) / 10
    software.rating_count += 1
    await software.save()
  }
  
  res.json({ code: 200, message: '评论发表成功', data: comment })
}

async function updateCommentStatus(req, res) {
  const { id } = req.params
  const { status } = req.body
  
  const comment = await Comment.findByPk(id)
  if (!comment) {
    return res.status(404).json({ code: 404, message: '评论不存在' })
  }
  
  comment.status = status
  await comment.save()
  
  res.json({ code: 200, message: '操作成功' })
}

async function deleteComment(req, res) {
  const { id } = req.params
  const comment = await Comment.findByPk(id)
  
  if (!comment) {
    return res.status(404).json({ code: 404, message: '评论不存在' })
  }
  
  await comment.destroy()
  res.json({ code: 200, message: '删除成功' })
}

module.exports = { getCommentList, createComment, updateCommentStatus, deleteComment }
