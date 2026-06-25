const authController = require('./controllers/auth')
const softwareController = require('./controllers/software')
const categoryController = require('./controllers/category')
const adController = require('./controllers/ad')
const commentController = require('./controllers/comment')
const submissionController = require('./controllers/submission')
const adminController = require('./controllers/admin')
const { verifyToken, parseQuery, parseBody, success, error } = require('./utils/auth')

exports.main = async (event, context) => {
  const httpMethod = event.httpMethod || event.method || 'GET'
  const path = event.path || event.url || '/'
  const queryParams = parseQuery(event.queryStringParameters ? Object.entries(event.queryStringParameters).map(([k, v]) => `${k}=${v}`).join('&') : '')
  const body = parseBody(event.body)

  const pathParts = path.replace(/^\/+|\/+$/g, '').split('/')

  let token = null
  if (event.headers) {
    const authHeader = event.headers.Authorization || event.headers.authorization || ''
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7)
    }
  }

  const user = token ? verifyToken(token) : null

  const isAdmin = user && user.role === 'admin'

  const routePath = pathParts.join('/')

  try {
    if (httpMethod === 'POST' && routePath === 'auth/register') {
      return await authController.register(body)
    }
    if (httpMethod === 'POST' && routePath === 'auth/login') {
      return await authController.login(body)
    }
    if (httpMethod === 'GET' && routePath === 'auth/profile') {
      return await authController.getProfile(user)
    }

    if (httpMethod === 'GET' && routePath === 'software/hot') {
      return await softwareController.getHotSoftware(queryParams)
    }
    if (httpMethod === 'GET' && routePath === 'software/newest') {
      return await softwareController.getNewestSoftware(queryParams)
    }
    if (httpMethod === 'GET' && routePath === 'software/featured') {
      return await softwareController.getFeaturedSoftware(queryParams)
    }
    if (httpMethod === 'GET' && routePath === 'software/list') {
      return await softwareController.getSoftwareList(queryParams)
    }
    if (httpMethod === 'GET' && pathParts[0] === 'software' && /^\d+$/.test(pathParts[1])) {
      return await softwareController.getSoftwareDetail(pathParts[1])
    }
    if (httpMethod === 'POST' && pathParts[0] === 'software' && pathParts[1] && /^\d+$/.test(pathParts[1]) && pathParts[2] === 'download') {
      return await softwareController.recordDownload(pathParts[1])
    }

    if (httpMethod === 'GET' && routePath === 'category/list') {
      return await categoryController.getCategoryList()
    }

    if (httpMethod === 'GET' && routePath === 'ad/active') {
      return await adController.getActiveAds()
    }

    if (httpMethod === 'GET' && routePath === 'comment/list') {
      return await commentController.getCommentList(queryParams)
    }
    if (httpMethod === 'POST' && routePath === 'comment') {
      return await commentController.createComment(body, user)
    }

    if (httpMethod === 'POST' && routePath === 'submission') {
      return await submissionController.createSubmission(body, user)
    }

    if (httpMethod === 'GET' && routePath === 'admin/dashboard') {
      if (!isAdmin) return error('无权限', 403)
      return await adminController.getDashboard()
    }
    if (httpMethod === 'GET' && routePath === 'admin/submissions') {
      if (!isAdmin) return error('无权限', 403)
      return await submissionController.getSubmissionList(queryParams)
    }
    if (httpMethod === 'PUT' && pathParts[0] === 'admin' && pathParts[1] === 'submissions' && /^\d+$/.test(pathParts[2]) && pathParts[3] === 'review') {
      if (!isAdmin) return error('无权限', 403)
      return await submissionController.reviewSubmission(pathParts[2], body)
    }
    if (httpMethod === 'GET' && routePath === 'admin/users') {
      if (!isAdmin) return error('无权限', 403)
      return await adminController.getUserList(queryParams)
    }
    if (httpMethod === 'PUT' && pathParts[0] === 'admin' && pathParts[1] === 'users' && /^\d+$/.test(pathParts[2]) && pathParts[3] === 'status') {
      if (!isAdmin) return error('无权限', 403)
      return await adminController.updateUserStatus(pathParts[2], body)
    }

    if (httpMethod === 'POST' && routePath === 'software') {
      if (!isAdmin) return error('无权限', 403)
      return await softwareController.createSoftware(body)
    }
    if (httpMethod === 'PUT' && pathParts[0] === 'software' && /^\d+$/.test(pathParts[1])) {
      if (!isAdmin) return error('无权限', 403)
      return await softwareController.updateSoftware(pathParts[1], body)
    }
    if (httpMethod === 'DELETE' && pathParts[0] === 'software' && /^\d+$/.test(pathParts[1])) {
      if (!isAdmin) return error('无权限', 403)
      return await softwareController.deleteSoftware(pathParts[1])
    }

    if (httpMethod === 'GET' && routePath === 'admin/categories') {
      if (!isAdmin) return error('无权限', 403)
      return await categoryController.getAllCategories(queryParams)
    }
    if (httpMethod === 'POST' && routePath === 'category') {
      if (!isAdmin) return error('无权限', 403)
      return await categoryController.createCategory(body)
    }
    if (httpMethod === 'PUT' && pathParts[0] === 'category' && /^\d+$/.test(pathParts[1])) {
      if (!isAdmin) return error('无权限', 403)
      return await categoryController.updateCategory(pathParts[1], body)
    }
    if (httpMethod === 'DELETE' && pathParts[0] === 'category' && /^\d+$/.test(pathParts[1])) {
      if (!isAdmin) return error('无权限', 403)
      return await categoryController.deleteCategory(pathParts[1])
    }

    if (httpMethod === 'GET' && routePath === 'admin/ads') {
      if (!isAdmin) return error('无权限', 403)
      return await adController.getAdList()
    }
    if (httpMethod === 'POST' && routePath === 'ad') {
      if (!isAdmin) return error('无权限', 403)
      return await adController.createAd(body)
    }
    if (httpMethod === 'PUT' && pathParts[0] === 'ad' && /^\d+$/.test(pathParts[1])) {
      if (!isAdmin) return error('无权限', 403)
      return await adController.updateAd(pathParts[1], body)
    }
    if (httpMethod === 'DELETE' && pathParts[0] === 'ad' && /^\d+$/.test(pathParts[1])) {
      if (!isAdmin) return error('无权限', 403)
      return await adController.deleteAd(pathParts[1])
    }

    if (httpMethod === 'GET' && routePath === 'admin/comments') {
      if (!isAdmin) return error('无权限', 403)
      return await commentController.getCommentList(queryParams)
    }
    if (httpMethod === 'PUT' && pathParts[0] === 'comment' && /^\d+$/.test(pathParts[1]) && pathParts[2] === 'status') {
      if (!isAdmin) return error('无权限', 403)
      return await commentController.updateCommentStatus(pathParts[1], body)
    }
    if (httpMethod === 'DELETE' && pathParts[0] === 'comment' && /^\d+$/.test(pathParts[1])) {
      if (!isAdmin) return error('无权限', 403)
      return await commentController.deleteComment(pathParts[1])
    }

    if (httpMethod === 'GET' && routePath === 'admin/settings') {
      if (!isAdmin) return error('无权限', 403)
      return await adminController.getSettings()
    }
    if (httpMethod === 'PUT' && routePath === 'admin/settings') {
      if (!isAdmin) return error('无权限', 403)
      return await adminController.updateSettings(body)
    }

    if (routePath === 'health' || routePath === '') {
      return success({ status: 'running' })
    }

    return error('接口不存在', 404)

  } catch (err) {
    console.error('API Error:', err)
    return error('服务器错误: ' + err.message, 500)
  }
}
