const { Submission, User } = require('../models')

async function getMySubmissions(req, res) {
  const { page = 1, page_size = 10 } = req.query
  
  const { count, rows } = await Submission.findAndCountAll({
    where: { user_id: req.user.id },
    order: [['id', 'DESC']],
    limit: parseInt(page_size),
    offset: (parseInt(page) - 1) * parseInt(page_size)
  })
  
  res.json({
    code: 200,
    data: { list: rows, total: count, page: parseInt(page), page_size: parseInt(page_size) }
  })
}

async function createSubmission(req, res) {
  const { software_name, version, description, download_url, category_id } = req.body
  
  if (!software_name) {
    return res.status(400).json({ code: 400, message: '请填写软件名称' })
  }
  
  const submission = await Submission.create({
    user_id: req.user.id,
    software_name,
    version: version || '',
    description: description || '',
    download_url: download_url || '',
    category_id: category_id || null,
    status: 0
  })
  
  res.json({ code: 200, message: '投稿成功，等待审核', data: submission })
}

module.exports = { getMySubmissions, createSubmission }
