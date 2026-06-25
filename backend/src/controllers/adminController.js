const { Op, fn, col } = require('sequelize')
const { Software, User, Category, Comment, Submission } = require('../models')

async function getDashboardStats(req, res) {
  const softwareCount = await Software.count()
  const userCount = await User.count()
  const categoryCount = await Category.count()
  const commentCount = await Comment.count()
  const pendingSubmissions = await Submission.count({ where: { status: 0 } })
  
  const totalDownloads = await Software.sum('download_count') || 0
  const totalViews = await Software.sum('view_count') || 0
  
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const todaySoftware = await Software.count({
    where: { create_time: { [Op.gte]: today } }
  })
  
  const todayUsers = await User.count({
    where: { create_time: { [Op.gte]: today } }
  })
  
  const hotSoftware = await Software.findAll({
    attributes: ['id', 'name', 'download_count', 'view_count'],
    where: { status: 1 },
    order: [['download_count', 'DESC']],
    limit: 5
  })
  
  const categoryStats = await Software.findAll({
    attributes: ['category_id', [fn('COUNT', col('id')), 'count']],
    group: ['category_id'],
    include: [{ model: Category, as: 'category', attributes: ['name'] }]
  })
  
  res.json({
    code: 200,
    data: {
      counts: {
        software: softwareCount,
        user: userCount,
        category: categoryCount,
        comment: commentCount,
        pending_submissions: pendingSubmissions,
        total_downloads: totalDownloads,
        total_views: totalViews,
        today_software: todaySoftware,
        today_users: todayUsers
      },
      hot_software: hotSoftware,
      category_stats: categoryStats
    }
  })
}

async function getUserList(req, res) {
  const { page = 1, page_size = 20, keyword, role, status } = req.query
  const where = {}
  
  if (keyword) {
    where[Op.or] = [
      { username: { [Op.like]: `%${keyword}%` } },
      { email: { [Op.like]: `%${keyword}%` } }
    ]
  }
  
  if (role) where.role = role
  if (status !== undefined) where.status = status
  
  const { count, rows } = await User.findAndCountAll({
    where,
    attributes: { exclude: ['password'] },
    order: [['id', 'DESC']],
    limit: parseInt(page_size),
    offset: (parseInt(page) - 1) * parseInt(page_size)
  })
  
  res.json({
    code: 200,
    data: { list: rows, total: count, page: parseInt(page), page_size: parseInt(page_size) }
  })
}

async function updateUserStatus(req, res) {
  const { id } = req.params
  const { status } = req.body
  
  const user = await User.findByPk(id)
  if (!user) {
    return res.status(404).json({ code: 404, message: '用户不存在' })
  }
  
  user.status = status
  await user.save()
  
  res.json({ code: 200, message: '操作成功' })
}

async function getSubmissionList(req, res) {
  const { page = 1, page_size = 20, status } = req.query
  const where = {}
  
  if (status !== undefined) where.status = status
  
  const { count, rows } = await Submission.findAndCountAll({
    where,
    include: [{ model: User, as: 'user', attributes: ['id', 'username', 'avatar'] }],
    order: [['id', 'DESC']],
    limit: parseInt(page_size),
    offset: (parseInt(page) - 1) * parseInt(page_size)
  })
  
  res.json({
    code: 200,
    data: { list: rows, total: count, page: parseInt(page), page_size: parseInt(page_size) }
  })
}

async function reviewSubmission(req, res) {
  const { id } = req.params
  const { status, review_remark } = req.body
  
  const submission = await Submission.findByPk(id)
  if (!submission) {
    return res.status(404).json({ code: 404, message: '投稿不存在' })
  }
  
  submission.status = status
  submission.review_remark = review_remark || ''
  submission.review_time = new Date()
  await submission.save()
  
  if (status === 1) {
    const user = await User.findByPk(submission.user_id)
    if (user) {
      user.points += 20
      await user.save()
    }
  }
  
  res.json({ code: 200, message: '审核完成' })
}

module.exports = {
  getDashboardStats,
  getUserList,
  updateUserStatus,
  getSubmissionList,
  reviewSubmission
}
