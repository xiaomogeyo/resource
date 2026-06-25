const { getDb } = require('../utils/db')
const { generateToken, hashPassword, comparePassword, success, error } = require('../utils/auth')

const db = getDb()
const _ = db.command

async function register(body) {
  const { username, email, password } = body

  if (!username || !password) {
    return error('用户名和密码不能为空')
  }

  const userRes = await db.collection('users').where({
    username
  }).get()

  if (userRes.data.length > 0) {
    return error('用户名已存在')
  }

  const now = new Date()
  const newUser = {
    username,
    email: email || '',
    password: hashPassword(password),
    role: 'user',
    level: 1,
    points: 0,
    status: 1,
    create_time: now,
    update_time: now
  }

  const res = await db.collection('users').add(newUser)

  return success({
    id: res.id,
    username,
    email: email || '',
    role: 'user',
    level: 1,
    points: 0
  })
}

async function login(body) {
  const { username, password } = body

  if (!username || !password) {
    return error('用户名和密码不能为空')
  }

  const userRes = await db.collection('users').where({
    username
  }).get()

  if (userRes.data.length === 0) {
    return error('用户名或密码错误')
  }

  const user = userRes.data[0]

  if (user.status !== 1) {
    return error('账号已被禁用')
  }

  if (!comparePassword(password, user.password)) {
    return error('用户名或密码错误')
  }

  const token = generateToken(user)

  return success({
    token,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      level: user.level,
      points: user.points
    }
  })
}

async function getProfile(user) {
  if (!user) {
    return error('未登录', 401)
  }

  const userRes = await db.collection('users').doc(user.id).get()

  if (!userRes.data) {
    return error('用户不存在', 404)
  }

  const u = userRes.data
  return success({
    id: u._id,
    username: u.username,
    email: u.email,
    role: u.role,
    level: u.level,
    points: u.points,
    status: u.status
  })
}

module.exports = {
  register,
  login,
  getProfile
}
