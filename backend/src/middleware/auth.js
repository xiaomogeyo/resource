const { verifyToken } = require('../utils/jwt')

function authRequired(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ code: 401, message: '请先登录' })
  }
  
  const decoded = verifyToken(token)
  if (!decoded) {
    return res.status(401).json({ code: 401, message: '登录已过期，请重新登录' })
  }
  
  req.user = decoded
  next()
}

function adminRequired(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ code: 403, message: '权限不足' })
  }
  next()
}

module.exports = { authRequired, adminRequired }
