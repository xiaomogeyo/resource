# 软件资源站 - 第一阶段实施计划

> **目标:** 搭建软件资源站的基础框架，实现核心功能（前台展示 + 后台管理 + 用户认证 + 广告管理），产出可运行的 MVP 版本。
>
> **架构:** 前后端分离架构，Vue 3 前端 + Node.js/Express 后端 + MySQL 数据库，RESTful API 通信，JWT 认证。
>
> **技术栈:** Vue 3 + Vite + Pinia + Vue Router + Element Plus + Node.js + Express + Sequelize + MySQL + JWT + bcryptjs
>
> **设计风格:** 科技感粒子风（深色背景 + 霓虹渐变 + 粒子光效）
>
> **首页布局:** 方案A - 经典左栏布局

---

## 项目目录结构

```
d:\桌面\资源站\
├── frontend/                 # 前端项目
│   ├── public/               # 静态资源
│   ├── src/
│   │   ├── api/              # API 请求封装
│   │   ├── assets/           # 资源文件
│   │   ├── components/       # 公共组件
│   │   ├── layouts/          # 布局组件
│   │   ├── router/           # 路由配置
│   │   ├── stores/           # Pinia 状态管理
│   │   ├── styles/           # 全局样式
│   │   ├── utils/            # 工具函数
│   │   ├── views/            # 页面组件
│   │   │   ├── admin/        # 后台管理页面
│   │   │   └── front/        # 前台页面
│   │   ├── App.vue
│   │   └── main.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                  # 后端项目
│   ├── src/
│   │   ├── config/           # 配置文件
│   │   ├── controllers/      # 控制器
│   │   ├── middleware/       # 中间件
│   │   ├── models/           # 数据模型
│   │   ├── routes/           # 路由
│   │   ├── services/         # 业务逻辑
│   │   ├── utils/            # 工具函数
│   │   └── app.js            # 入口文件
│   ├── uploads/              # 上传文件
│   ├── .env
│   └── package.json
│
└── docs/
    └── design-spec.md        # 设计规格说明书
```

---

## Task 1: 后端项目初始化与基础配置

**Files:**
- Create: `backend/package.json`
- Create: `backend/.env`
- Create: `backend/src/app.js`

### Step 1.1: 创建 package.json

```json
{
  "name": "resource-station-backend",
  "version": "1.0.0",
  "description": "软件资源站后端服务",
  "main": "src/app.js",
  "scripts": {
    "start": "node src/app.js",
    "dev": "nodemon src/app.js",
    "init-db": "node src/utils/init-db.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "sequelize": "^6.35.0",
    "mysql2": "^3.6.5",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "multer": "^1.4.5-lts.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}
```

### Step 1.2: 创建环境配置文件

```
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=resource_station
DB_USER=root
DB_PASSWORD=
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRES_IN=7d
UPLOAD_DIR=uploads
```

### Step 1.3: 创建入口文件 app.js

```js
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const { sequelize } = require('./models')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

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
  })
}).catch(err => {
  console.error('数据库连接失败:', err)
})
```

---

## Task 2: 数据库模型

**Files:**
- Create: `backend/src/models/index.js`
- Create: `backend/src/models/user.js`
- Create: `backend/src/models/category.js`
- Create: `backend/src/models/software.js`
- Create: `backend/src/models/comment.js`
- Create: `backend/src/models/submission.js`
- Create: `backend/src/models/adSlot.js`
- Create: `backend/src/utils/init-db.js`

### Step 2.1: Sequelize 实例 (models/index.js)

```js
const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    define: {
      timestamps: true,
      createdAt: 'create_time',
      updatedAt: 'update_time',
      underscored: true
    },
    timezone: '+08:00',
    logging: false
  }
)

const User = require('./user')
const Category = require('./category')
const Software = require('./software')
const Comment = require('./comment')
const Submission = require('./submission')
const AdSlot = require('./adSlot')

Software.belongsTo(Category, { foreignKey: 'category_id', as: 'category' })
Category.hasMany(Software, { foreignKey: 'category_id', as: 'softwares' })

Comment.belongsTo(Software, { foreignKey: 'software_id', as: 'software' })
Software.hasMany(Comment, { foreignKey: 'software_id', as: 'comments' })

Comment.belongsTo(User, { foreignKey: 'user_id', as: 'user' })
User.hasMany(Comment, { foreignKey: 'user_id', as: 'comments' })

Submission.belongsTo(User, { foreignKey: 'user_id', as: 'user' })
User.hasMany(Submission, { foreignKey: 'user_id', as: 'submissions' })

module.exports = {
  sequelize,
  User,
  Category,
  Software,
  Comment,
  Submission,
  AdSlot
}
```

### Step 2.2: 用户模型 (models/user.js)

```js
const { DataTypes } = require('sequelize')
const { sequelize } = require('./index')

const User = sequelize.define('user', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  avatar: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  role: {
    type: DataTypes.STRING(20),
    defaultValue: 'user'
  },
  level: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  points: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  last_login_time: {
    type: DataTypes.DATE
  }
}, {
  tableName: 'user'
})

module.exports = User
```

### Step 2.3: 分类模型 (models/category.js)

```js
const { DataTypes } = require('sequelize')
const { sequelize } = require('./index')

const Category = sequelize.define('category', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  parent_id: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  icon: {
    type: DataTypes.STRING(200),
    defaultValue: ''
  },
  sort: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'category'
})

module.exports = Category
```

### Step 2.4: 软件模型 (models/software.js)

```js
const { DataTypes } = require('sequelize')
const { sequelize } = require('./index')

const Software = sequelize.define('software', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(200),
    allowNull: false,
    unique: true
  },
  version: {
    type: DataTypes.STRING(50),
    defaultValue: ''
  },
  size: {
    type: DataTypes.STRING(50),
    defaultValue: ''
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  features: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  screenshots: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  download_url: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  download_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  view_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  rating: {
    type: DataTypes.DECIMAL(2, 1),
    defaultValue: 0
  },
  rating_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  is_featured: {
    type: DataTypes.TINYINT,
    defaultValue: 0
  },
  seo_title: {
    type: DataTypes.STRING(200),
    defaultValue: ''
  },
  seo_keywords: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  seo_description: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'software',
  indexes: [
    { fields: ['category_id'] },
    { fields: ['status'] },
    { fields: ['is_featured'] },
    { fields: ['download_count'] },
    { fields: ['create_time'] }
  ]
})

module.exports = Software
```

### Step 2.5: 评论模型 (models/comment.js)

```js
const { DataTypes } = require('sequelize')
const { sequelize } = require('./index')

const Comment = sequelize.define('comment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  software_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  rating: {
    type: DataTypes.TINYINT
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'comment'
})

module.exports = Comment
```

### Step 2.6: 投稿模型 (models/submission.js)

```js
const { DataTypes } = require('sequelize')
const { sequelize } = require('./index')

const Submission = sequelize.define('submission', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  software_name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  version: {
    type: DataTypes.STRING(50),
    defaultValue: ''
  },
  description: {
    type: DataTypes.TEXT
  },
  download_url: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  category_id: {
    type: DataTypes.INTEGER
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 0
  },
  review_remark: {
    type: DataTypes.STRING(500),
    defaultValue: ''
  },
  review_time: {
    type: DataTypes.DATE
  }
}, {
  tableName: 'submission'
})

module.exports = Submission
```

### Step 2.7: 广告位模型 (models/adSlot.js)

```js
const { DataTypes } = require('sequelize')
const { sequelize } = require('./index')

const AdSlot = sequelize.define('ad_slot', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  position: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  ad_code: {
    type: DataTypes.TEXT
  },
  sort: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'ad_slot'
})

module.exports = AdSlot
```

### Step 2.8: 数据库初始化脚本 (utils/init-db.js)

```js
require('dotenv').config()
const bcrypt = require('bcryptjs')
const { sequelize, User, Category, Software, AdSlot } = require('../models')

async function initDatabase() {
  console.log('开始初始化数据库...')
  
  await sequelize.sync({ force: true })
  console.log('数据表创建完成')
  
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await User.create({
    username: 'admin',
    email: 'admin@example.com',
    password: hashedPassword,
    role: 'admin',
    status: 1
  })
  console.log('管理员账号创建成功: admin / admin123')
  
  const categories = [
    { name: '系统工具', slug: 'system-tools', icon: 'Monitor', sort: 1 },
    { name: '办公软件', slug: 'office', icon: 'Document', sort: 2 },
    { name: '图形图像', slug: 'graphics', icon: 'Picture', sort: 3 },
    { name: '网络工具', slug: 'network', icon: 'Connection', sort: 4 },
    { name: '多媒体类', slug: 'multimedia', icon: 'VideoCamera', sort: 5 },
    { name: '编程开发', slug: 'development', icon: 'Code', sort: 6 },
    { name: '安全软件', slug: 'security', icon: 'Lock', sort: 7 },
    { name: '游戏娱乐', slug: 'games', icon: 'Game', sort: 8 }
  ]
  await Category.bulkCreate(categories)
  console.log('分类数据创建完成')
  
  const adSlots = [
    { name: '首页顶部横幅', position: 'top_banner', sort: 1 },
    { name: '侧边栏顶部', position: 'sidebar_top', sort: 2 },
    { name: '侧边栏中部', position: 'sidebar_middle', sort: 3 },
    { name: '详情页顶部', position: 'detail_top', sort: 4 },
    { name: '详情页底部', position: 'detail_bottom', sort: 5 },
    { name: '列表页右侧', position: 'list_side', sort: 6 }
  ]
  await AdSlot.bulkCreate(adSlots)
  console.log('广告位数据创建完成')
  
  const sampleSoftware = [
    {
      name: 'Chrome 浏览器',
      slug: 'chrome-browser',
      version: 'v120.0',
      size: '80MB',
      category_id: 1,
      description: 'Google Chrome 是一款快速、安全且免费的网络浏览器。',
      features: ['快速浏览', '安全防护', '扩展丰富', '同步功能'],
      screenshots: [],
      download_url: 'https://www.google.com/chrome/',
      download_count: 12500,
      view_count: 25000,
      is_featured: 1,
      seo_title: 'Chrome 浏览器官方下载',
      seo_keywords: 'chrome,浏览器,谷歌浏览器',
      seo_description: 'Google Chrome 浏览器官方下载，快速安全的网页浏览器。'
    },
    {
      name: 'VS Code',
      slug: 'vscode',
      version: 'v1.85',
      size: '95MB',
      category_id: 6,
      description: 'Visual Studio Code 是一款轻量级但功能强大的代码编辑器。',
      features: ['智能补全', '调试功能', 'Git集成', '丰富插件'],
      screenshots: [],
      download_url: 'https://code.visualstudio.com/',
      download_count: 8900,
      view_count: 18000,
      is_featured: 1,
      seo_title: 'VS Code 编辑器下载',
      seo_keywords: 'vscode,代码编辑器,微软',
      seo_description: 'Visual Studio Code 免费代码编辑器下载。'
    },
    {
      name: 'WPS Office',
      slug: 'wps-office',
      version: '2023',
      size: '120MB',
      category_id: 2,
      description: 'WPS Office 是一款功能强大的办公软件套装。',
      features: ['文字处理', '表格制作', '演示文稿', 'PDF编辑'],
      screenshots: [],
      download_url: 'https://www.wps.cn/',
      download_count: 15600,
      view_count: 28000,
      is_featured: 1,
      seo_title: 'WPS Office 官方下载',
      seo_keywords: 'wps,办公软件,office',
      seo_description: 'WPS Office 免费办公软件下载。'
    },
    {
      name: 'WinRAR',
      slug: 'winrar',
      version: 'v6.2',
      size: '3MB',
      category_id: 1,
      description: 'WinRAR 是一款流行的压缩解压缩工具。',
      features: ['高压缩比', '多格式支持', '分卷压缩', '加密保护'],
      screenshots: [],
      download_url: 'https://www.win-rar.com/',
      download_count: 20000,
      view_count: 35000,
      is_featured: 0,
      seo_title: 'WinRAR 压缩软件下载',
      seo_keywords: 'winrar,压缩软件,解压',
      seo_description: 'WinRAR 压缩解压缩软件免费下载。'
    },
    {
      name: '钉钉',
      slug: 'dingtalk',
      version: 'v7.0',
      size: '150MB',
      category_id: 2,
      description: '钉钉是阿里巴巴集团打造的企业级智能移动办公平台。',
      features: ['即时通讯', '视频会议', '考勤打卡', '审批流程'],
      screenshots: [],
      download_url: 'https://www.dingtalk.com/',
      download_count: 10000,
      view_count: 16000,
      is_featured: 0,
      seo_title: '钉钉电脑版下载',
      seo_keywords: '钉钉,办公软件,企业通讯',
      seo_description: '钉钉电脑版官方下载，企业办公协作平台。'
    },
    {
      name: 'Photoshop',
      slug: 'photoshop',
      version: '2024',
      size: '2.5GB',
      category_id: 3,
      description: 'Adobe Photoshop 是业界标准的图像编辑软件。',
      features: ['图层编辑', '滤镜效果', '画笔工具', 'AI 功能'],
      screenshots: [],
      download_url: 'https://www.adobe.com/products/photoshop.html',
      download_count: 9500,
      view_count: 22000,
      is_featured: 1,
      seo_title: 'Photoshop 下载',
      seo_keywords: 'photoshop,ps,图像编辑',
      seo_description: 'Adobe Photoshop 图像编辑软件下载。'
    }
  ]
  await Software.bulkCreate(sampleSoftware)
  console.log('示例软件数据创建完成')
  
  console.log('\n数据库初始化完成！')
  console.log('管理员账号: admin / admin123')
  process.exit(0)
}

initDatabase().catch(err => {
  console.error('初始化失败:', err)
  process.exit(1)
})
```

---

## Task 3: 用户认证 API

**Files:**
- Create: `backend/src/utils/jwt.js`
- Create: `backend/src/middleware/auth.js`
- Create: `backend/src/controllers/authController.js`
- Create: `backend/src/routes/auth.js`

### Step 3.1: JWT 工具 (utils/jwt.js)

```js
const jwt = require('jsonwebtoken')

function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )
}

function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET)
  } catch (err) {
    return null
  }
}

module.exports = { generateToken, verifyToken }
```

### Step 3.2: 认证中间件 (middleware/auth.js)

```js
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
```

### Step 3.3: 认证控制器 (controllers/authController.js)

```js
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
```

### Step 3.4: 认证路由 (routes/auth.js)

```js
const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')
const { authRequired } = require('../middleware/auth')

router.post('/register', authController.register)
router.post('/login', authController.login)
router.get('/profile', authRequired, authController.getProfile)
router.put('/profile', authRequired, authController.updateProfile)

module.exports = router
```

---

## Task 4: 分类管理 API

**Files:**
- Create: `backend/src/controllers/categoryController.js`
- Create: `backend/src/routes/category.js`

### Step 4.1: 分类控制器 (controllers/categoryController.js)

```js
const { Category } = require('../models')

async function getCategoryList(req, res) {
  const categories = await Category.findAll({
    where: { status: 1 },
    order: [['sort', 'ASC'], ['id', 'ASC']]
  })
  
  res.json({ code: 200, data: categories })
}

async function getCategoryTree(req, res) {
  const categories = await Category.findAll({
    order: [['sort', 'ASC'], ['id', 'ASC']]
  })
  
  function buildTree(parentId = 0) {
    return categories
      .filter(c => c.parent_id === parentId)
      .map(c => ({
        ...c.toJSON(),
        children: buildTree(c.id)
      }))
  }
  
  res.json({ code: 200, data: buildTree(0) })
}

async function getCategoryById(req, res) {
  const { id } = req.params
  const category = await Category.findByPk(id)
  
  if (!category) {
    return res.status(404).json({ code: 404, message: '分类不存在' })
  }
  
  res.json({ code: 200, data: category })
}

async function createCategory(req, res) {
  const { name, slug, parent_id = 0, icon = '', sort = 0, status = 1 } = req.body
  
  if (!name || !slug) {
    return res.status(400).json({ code: 400, message: '分类名称和标识不能为空' })
  }
  
  const existing = await Category.findOne({ where: { slug } })
  if (existing) {
    return res.status(400).json({ code: 400, message: '分类标识已存在' })
  }
  
  const category = await Category.create({
    name, slug, parent_id, icon, sort, status
  })
  
  res.json({ code: 200, message: '创建成功', data: category })
}

async function updateCategory(req, res) {
  const { id } = req.params
  const category = await Category.findByPk(id)
  
  if (!category) {
    return res.status(404).json({ code: 404, message: '分类不存在' })
  }
  
  const { name, slug, parent_id, icon, sort, status } = req.body
  
  if (name !== undefined) category.name = name
  if (slug !== undefined) category.slug = slug
  if (parent_id !== undefined) category.parent_id = parent_id
  if (icon !== undefined) category.icon = icon
  if (sort !== undefined) category.sort = sort
  if (status !== undefined) category.status = status
  
  await category.save()
  
  res.json({ code: 200, message: '更新成功', data: category })
}

async function deleteCategory(req, res) {
  const { id } = req.params
  const category = await Category.findByPk(id)
  
  if (!category) {
    return res.status(404).json({ code: 404, message: '分类不存在' })
  }
  
  await category.destroy()
  
  res.json({ code: 200, message: '删除成功' })
}

module.exports = {
  getCategoryList,
  getCategoryTree,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
}
```

### Step 4.2: 分类路由 (routes/category.js)

```js
const express = require('express')
const router = express.Router()
const categoryController = require('../controllers/categoryController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/list', categoryController.getCategoryList)
router.get('/tree', categoryController.getCategoryTree)
router.get('/:id', categoryController.getCategoryById)

router.post('/', authRequired, adminRequired, categoryController.createCategory)
router.put('/:id', authRequired, adminRequired, categoryController.updateCategory)
router.delete('/:id', authRequired, adminRequired, categoryController.deleteCategory)

module.exports = router
```

---

## Task 5: 软件管理 API

**Files:**
- Create: `backend/src/controllers/softwareController.js`
- Create: `backend/src/routes/software.js`

### Step 5.1: 软件控制器 (controllers/softwareController.js)

```js
const { Op } = require('sequelize')
const { Software, Category } = require('../models')

async function getSoftwareList(req, res) {
  const {
    page = 1,
    page_size = 20,
    category_id,
    keyword,
    sort = 'create_time',
    order = 'desc',
    status
  } = req.query
  
  const where = {}
  
  if (category_id) {
    where.category_id = category_id
  }
  
  if (status !== undefined) {
    where.status = status
  } else {
    where.status = 1
  }
  
  if (keyword) {
    where[Op.or] = [
      { name: { [Op.like]: `%${keyword}%` } },
      { description: { [Op.like]: `%${keyword}%` } }
    ]
  }
  
  const validSorts = ['create_time', 'download_count', 'view_count', 'rating']
  const sortField = validSorts.includes(sort) ? sort : 'create_time'
  const orderDirection = order === 'asc' ? 'ASC' : 'DESC'
  
  const { count, rows } = await Software.findAndCountAll({
    where,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }],
    order: [[sortField, orderDirection]],
    limit: parseInt(page_size),
    offset: (parseInt(page) - 1) * parseInt(page_size)
  })
  
  res.json({
    code: 200,
    data: {
      list: rows,
      total: count,
      page: parseInt(page),
      page_size: parseInt(page_size)
    }
  })
}

async function getSoftwareById(req, res) {
  const { id } = req.params
  
  let software
  if (isNaN(id)) {
    software = await Software.findOne({
      where: { slug: id, status: 1 },
      include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }]
    })
  } else {
    software = await Software.findByPk(id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }]
    })
  }
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.increment('view_count')
  
  res.json({ code: 200, data: software })
}

async function getFeaturedSoftware(req, res) {
  const { limit = 6 } = req.query
  
  const software = await Software.findAll({
    where: { is_featured: 1, status: 1 },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    order: [['id', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: software })
}

async function getNewestSoftware(req, res) {
  const { limit = 10 } = req.query
  
  const software = await Software.findAll({
    where: { status: 1 },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    order: [['create_time', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: software })
}

async function getHotSoftware(req, res) {
  const { limit = 10 } = req.query
  
  const software = await Software.findAll({
    where: { status: 1 },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    order: [['download_count', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: software })
}

async function incrementDownload(req, res) {
  const { id } = req.params
  const software = await Software.findByPk(id)
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.increment('download_count')
  
  res.json({ code: 200, message: 'ok' })
}

async function getRelatedSoftware(req, res) {
  const { id } = req.params
  const { limit = 6 } = req.query
  
  const software = await Software.findByPk(id)
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  const related = await Software.findAll({
    where: {
      category_id: software.category_id,
      status: 1,
      id: { [Op.ne]: id }
    },
    order: [['download_count', 'DESC']],
    limit: parseInt(limit)
  })
  
  res.json({ code: 200, data: related })
}

async function createSoftware(req, res) {
  const softwareData = req.body
  
  if (!softwareData.name || !softwareData.slug || !softwareData.category_id) {
    return res.status(400).json({ code: 400, message: '请填写必填信息' })
  }
  
  const existing = await Software.findOne({ where: { slug: softwareData.slug } })
  if (existing) {
    return res.status(400).json({ code: 400, message: '软件标识已存在' })
  }
  
  const software = await Software.create(softwareData)
  
  res.json({ code: 200, message: '创建成功', data: software })
}

async function updateSoftware(req, res) {
  const { id } = req.params
  const software = await Software.findByPk(id)
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.update(req.body)
  
  res.json({ code: 200, message: '更新成功', data: software })
}

async function deleteSoftware(req, res) {
  const { id } = req.params
  const software = await Software.findByPk(id)
  
  if (!software) {
    return res.status(404).json({ code: 404, message: '软件不存在' })
  }
  
  await software.destroy()
  
  res.json({ code: 200, message: '删除成功' })
}

async function batchDeleteSoftware(req, res) {
  const { ids } = req.body
  
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ code: 400, message: '请选择要删除的软件' })
  }
  
  await Software.destroy({ where: { id: ids } })
  
  res.json({ code: 200, message: '批量删除成功' })
}

async function batchUpdateStatus(req, res) {
  const { ids, status } = req.body
  
  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ code: 400, message: '请选择要操作的软件' })
  }
  
  await Software.update({ status }, { where: { id: ids } })
  
  res.json({ code: 200, message: '操作成功' })
}

module.exports = {
  getSoftwareList,
  getSoftwareById,
  getFeaturedSoftware,
  getNewestSoftware,
  getHotSoftware,
  incrementDownload,
  getRelatedSoftware,
  createSoftware,
  updateSoftware,
  deleteSoftware,
  batchDeleteSoftware,
  batchUpdateStatus
}
```

### Step 5.2: 软件路由 (routes/software.js)

```js
const express = require('express')
const router = express.Router()
const softwareController = require('../controllers/softwareController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/list', softwareController.getSoftwareList)
router.get('/featured', softwareController.getFeaturedSoftware)
router.get('/newest', softwareController.getNewestSoftware)
router.get('/hot', softwareController.getHotSoftware)
router.get('/:id', softwareController.getSoftwareById)
router.get('/:id/related', softwareController.getRelatedSoftware)
router.post('/:id/download', softwareController.incrementDownload)

router.post('/', authRequired, adminRequired, softwareController.createSoftware)
router.put('/:id', authRequired, adminRequired, softwareController.updateSoftware)
router.delete('/:id', authRequired, adminRequired, softwareController.deleteSoftware)
router.post('/batch/delete', authRequired, adminRequired, softwareController.batchDeleteSoftware)
router.post('/batch/status', authRequired, adminRequired, softwareController.batchUpdateStatus)

module.exports = router
```

---

## Task 6: 广告位 API + 评论 API + 投稿 API

**Files:**
- Create: `backend/src/controllers/adController.js`
- Create: `backend/src/routes/ad.js`
- Create: `backend/src/controllers/commentController.js`
- Create: `backend/src/routes/comment.js`
- Create: `backend/src/controllers/submissionController.js`
- Create: `backend/src/routes/submission.js`

### Step 6.1: 广告控制器 (controllers/adController.js)

```js
const { AdSlot } = require('../models')

async function getActiveAds(req, res) {
  const ads = await AdSlot.findAll({
    where: { status: 1 },
    order: [['sort', 'ASC']]
  })
  
  const adMap = {}
  ads.forEach(ad => {
    adMap[ad.position] = ad
  })
  
  res.json({ code: 200, data: adMap })
}

async function getAdList(req, res) {
  const ads = await AdSlot.findAll({
    order: [['sort', 'ASC'], ['id', 'ASC']]
  })
  
  res.json({ code: 200, data: ads })
}

async function createAd(req, res) {
  const { name, position, ad_code = '', sort = 0, status = 1 } = req.body
  
  if (!name || !position) {
    return res.status(400).json({ code: 400, message: '请填写完整信息' })
  }
  
  const existing = await AdSlot.findOne({ where: { position } })
  if (existing) {
    return res.status(400).json({ code: 400, message: '位置标识已存在' })
  }
  
  const ad = await AdSlot.create({ name, position, ad_code, sort, status })
  res.json({ code: 200, message: '创建成功', data: ad })
}

async function updateAd(req, res) {
  const { id } = req.params
  const ad = await AdSlot.findByPk(id)
  
  if (!ad) {
    return res.status(404).json({ code: 404, message: '广告位不存在' })
  }
  
  const { name, position, ad_code, sort, status } = req.body
  if (name !== undefined) ad.name = name
  if (position !== undefined) ad.position = position
  if (ad_code !== undefined) ad.ad_code = ad_code
  if (sort !== undefined) ad.sort = sort
  if (status !== undefined) ad.status = status
  
  await ad.save()
  res.json({ code: 200, message: '更新成功', data: ad })
}

async function deleteAd(req, res) {
  const { id } = req.params
  const ad = await AdSlot.findByPk(id)
  
  if (!ad) {
    return res.status(404).json({ code: 404, message: '广告位不存在' })
  }
  
  await ad.destroy()
  res.json({ code: 200, message: '删除成功' })
}

module.exports = { getActiveAds, getAdList, createAd, updateAd, deleteAd }
```

### Step 6.2: 广告路由 (routes/ad.js)

```js
const express = require('express')
const router = express.Router()
const adController = require('../controllers/adController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/active', adController.getActiveAds)

router.get('/list', authRequired, adminRequired, adController.getAdList)
router.post('/', authRequired, adminRequired, adController.createAd)
router.put('/:id', authRequired, adminRequired, adController.updateAd)
router.delete('/:id', authRequired, adminRequired, adController.deleteAd)

module.exports = router
```

### Step 6.3: 评论控制器 (controllers/commentController.js)

```js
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
```

### Step 6.4: 评论路由 (routes/comment.js)

```js
const express = require('express')
const router = express.Router()
const commentController = require('../controllers/commentController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/list', commentController.getCommentList)
router.post('/', authRequired, commentController.createComment)
router.put('/:id/status', authRequired, adminRequired, commentController.updateCommentStatus)
router.delete('/:id', authRequired, adminRequired, commentController.deleteComment)

module.exports = router
```

### Step 6.5: 投稿控制器 (controllers/submissionController.js)

```js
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
```

### Step 6.6: 投稿路由 (routes/submission.js)

```js
const express = require('express')
const router = express.Router()
const submissionController = require('../controllers/submissionController')
const { authRequired } = require('../middleware/auth')

router.get('/my', authRequired, submissionController.getMySubmissions)
router.post('/', authRequired, submissionController.createSubmission)

module.exports = router
```

---

## Task 7: 管理员 API

**Files:**
- Create: `backend/src/controllers/adminController.js`
- Create: `backend/src/routes/admin.js`

### Step 7.1: 管理员控制器 (controllers/adminController.js)

```js
const { Op } = require('sequelize')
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
    attributes: ['category_id', [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']],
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
```

### Step 7.2: 管理员路由 (routes/admin.js)

```js
const express = require('express')
const router = express.Router()
const adminController = require('../controllers/adminController')
const { authRequired, adminRequired } = require('../middleware/auth')

router.get('/dashboard', authRequired, adminRequired, adminController.getDashboardStats)
router.get('/users', authRequired, adminRequired, adminController.getUserList)
router.put('/users/:id/status', authRequired, adminRequired, adminController.updateUserStatus)
router.get('/submissions', authRequired, adminRequired, adminController.getSubmissionList)
router.put('/submissions/:id/review', authRequired, adminRequired, adminController.reviewSubmission)

module.exports = router
```
