require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')
const { sequelize } = require('./models')

const app = express()
const PORT = process.env.PORT || 3000

const uploadDir = path.join(__dirname, '../uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(uploadDir))

app.use('/api/auth', require('./routes/auth'))
app.use('/api/software', require('./routes/software'))
app.use('/api/category', require('./routes/category'))
app.use('/api/ad', require('./routes/ad'))
app.use('/api/admin', require('./routes/admin'))
app.use('/api/comment', require('./routes/comment'))
app.use('/api/submission', require('./routes/submission'))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '服务运行正常' })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ code: 500, message: '服务器内部错误' })
})

sequelize.sync({ force: false }).then(() => {
  console.log('数据库连接成功')
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`服务运行在 http://127.0.0.1:${PORT}`)
    console.log(`健康检查: http://127.0.0.1:${PORT}/api/health`)
  })
}).catch(err => {
  console.error('数据库连接失败:', err.message)
  console.log('请确保 MySQL 服务已启动，并在 .env 中配置正确的数据库连接信息')
})
