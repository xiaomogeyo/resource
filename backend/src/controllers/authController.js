const bcrypt = require('bcryptjs')
const { Op } = require('sequelize')
const { User } = require('../models')
const { generateToken } = require('../utils/jwt')

async function register(req, res) {
  const { username, email, password } = req.body
  
  if (!username || !email || !password) {
    return res.status(400).json({ code: 400, message: '请填写完整信息' })
  }
  
  if (username.length < 3 || username.length > 20) {
    return res.status(400).json({ code: 400, message: '用户名长度需在3-20个字符之间' })
  }
  
  if (password.length < 6) {
    return res.status(400).json({ code: 400, message: '密码长度不能少于6位' })
  }
  
  const existingUser = await User.findOne({
    where: {
      [Op.or]: [{ username }, { email }]
    }
  })
  
  if (existingUser) {
    return res.status(400).json({ code: 400, message: '用户名或邮箱已被注册' })
  }
  
  const hashedPassword = await bcrypt.hash(password, 10)
  const user = await User.create({
    username,
    email,
    password: hashedPassword,
    role: 'user',
    level: 1,
    points: 10,
    status: 1
  })
  
  const token = generateToken(user)
  
  res.json({
    code: 200,
    message: '注册成功',
    data: {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        level: user.level,
        points: user.points
      }
    }
  })
}

async function login(req, res) {
  const { username, password } = req.body
  
  if (!username || !password) {
    return res.status(400).json({ code: 400, message: '请输入用户名和密码' })
  }
  
  const user = await User.findOne({
    where: {
      [Op.or]: [{ username }, { email: username }]
    }
  })
  
  if (!user) {
    return res.status(400).json({ code: 400, message: '用户名或密码错误' })
  }
  
  if (user.status !== 1) {
    return res.status(400).json({ code: 400, message: '账号已被禁用' })
  }
  
  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    return res.status(400).json({ code: 400, message: '用户名或密码错误' })
  }
  
  await user.update({ last_login_time: new Date() })
  
  const token = generateToken(user)
  
  res.json({
    code: 200,
    message: '登录成功',
    data: {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        level: user.level,
        points: user.points
      }
    }
  })
}

async function getProfile(req, res) {
  const user = await User.findByPk(req.user.id, {
    attributes: ['id', 'username', 'email', 'avatar', 'role', 'level', 'points', 'create_time', 'last_login_time']
  })
  
  if (!user) {
    return res.status(404).json({ code: 404, message: '用户不存在' })
  }
  
  res.json({ code: 200, data: user })
}

async function updateProfile(req, res) {
  const { avatar } = req.body
  const user = await User.findByPk(req.user.id)
  
  if (!user) {
    return res.status(404).json({ code: 404, message: '用户不存在' })
  }
  
  if (avatar !== undefined) {
    user.avatar = avatar
  }
  
  await user.save()
  
  res.json({
    code: 200,
    message: '更新成功',
    data: {
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      role: user.role,
      level: user.level,
      points: user.points
    }
  })
}

module.exports = { register, login, getProfile, updateProfile }
