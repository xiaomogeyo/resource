const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const authRoutes = require('../src/routes/auth')
const softwareRoutes = require('../src/routes/software')
const categoryRoutes = require('../src/routes/category')
const adRoutes = require('../src/routes/ad')
const commentRoutes = require('../src/routes/comment')
const submissionRoutes = require('../src/routes/submission')
const adminRoutes = require('../src/routes/admin')

app.use('/api/auth', authRoutes)
app.use('/api/software', softwareRoutes)
app.use('/api/category', categoryRoutes)
app.use('/api/ad', adRoutes)
app.use('/api/comment', commentRoutes)
app.use('/api/submission', submissionRoutes)
app.use('/api/admin', adminRoutes)

app.get('/api/health', (req, res) => {
  res.json({ code: 200, message: 'ok', data: { status: 'running' } })
})

module.exports = app
