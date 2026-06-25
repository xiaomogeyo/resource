require('dotenv').config()
const bcrypt = require('bcryptjs')
const { sequelize, User, Category, Software, AdSlot } = require('../models')

async function initDatabase() {
  console.log('开始初始化数据库...')
  
  await sequelize.sync({ force: true })
  console.log('✓ 数据表创建完成')
  
  const hashedPassword = await bcrypt.hash('admin123', 10)
  await User.create({
    username: 'admin',
    email: 'admin@example.com',
    password: hashedPassword,
    role: 'admin',
    status: 1
  })
  console.log('✓ 管理员账号创建成功: admin / admin123')
  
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
  console.log('✓ 分类数据创建完成 (8个分类)')
  
  const adSlots = [
    { name: '首页顶部横幅', position: 'top_banner', sort: 1 },
    { name: '侧边栏顶部', position: 'sidebar_top', sort: 2 },
    { name: '侧边栏中部', position: 'sidebar_middle', sort: 3 },
    { name: '详情页顶部', position: 'detail_top', sort: 4 },
    { name: '详情页底部', position: 'detail_bottom', sort: 5 },
    { name: '列表页右侧', position: 'list_side', sort: 6 }
  ]
  await AdSlot.bulkCreate(adSlots)
  console.log('✓ 广告位数据创建完成 (6个广告位)')
  
  const sampleSoftware = [
    {
      name: 'Chrome 浏览器',
      slug: 'chrome-browser',
      version: 'v120.0',
      size: '80MB',
      category_id: 1,
      description: 'Google Chrome 是一款快速、安全且免费的网络浏览器。内置强大的扩展程序和主题，可自定义您的浏览体验。',
      features: ['快速浏览', '安全防护', '扩展丰富', '同步功能', '隐私保护'],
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
      description: 'Visual Studio Code 是一款轻量级但功能强大的源代码编辑器，支持多种编程语言。',
      features: ['智能补全', '调试功能', 'Git集成', '丰富插件', '多语言支持'],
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
      description: 'WPS Office 是一款功能强大的办公软件套装，包含文字、表格、演示三大组件。',
      features: ['文字处理', '表格制作', '演示文稿', 'PDF编辑', '云存储'],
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
      description: 'WinRAR 是一款流行的压缩解压缩工具，支持 RAR 和 ZIP 等多种格式。',
      features: ['高压缩比', '多格式支持', '分卷压缩', '加密保护', '修复功能'],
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
      features: ['即时通讯', '视频会议', '考勤打卡', '审批流程', '文档协作'],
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
      description: 'Adobe Photoshop 是业界标准的图像编辑软件，专业图像处理的行业标杆。',
      features: ['图层编辑', '滤镜效果', '画笔工具', 'AI 功能', '3D 编辑'],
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
  console.log('✓ 示例软件数据创建完成 (6款软件)')
  
  console.log('\n========================================')
  console.log('  数据库初始化完成！')
  console.log('  管理员账号: admin / admin123')
  console.log('========================================')
  process.exit(0)
}

initDatabase().catch(err => {
  console.error('初始化失败:', err.message)
  process.exit(1)
})
