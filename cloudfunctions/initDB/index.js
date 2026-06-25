const cloud = require('@cloudbase/node-sdk')
const bcrypt = require('bcryptjs')

const app = cloud.init({
  env: cloud.SYMBOL_CURRENT_ENV
})
const db = app.database()

const categories = [
  { name: '系统工具', slug: 'system-tools', sort: 1, status: 1, icon: '💻' },
  { name: '办公软件', slug: 'office', sort: 2, status: 1, icon: '📊' },
  { name: '设计创意', slug: 'design', sort: 3, status: 1, icon: '🎨' },
  { name: '网络工具', slug: 'network', sort: 4, status: 1, icon: '🌐' },
  { name: '影音播放', slug: 'media', sort: 5, status: 1, icon: '🎵' },
  { name: '安全防护', slug: 'security', sort: 6, status: 1, icon: '🛡️' },
  { name: '开发工具', slug: 'dev-tools', sort: 7, status: 1, icon: '⚙️' },
  { name: '压缩解压', slug: 'compression', sort: 8, status: 1, icon: '📦' },
  { name: '输入法', slug: 'input-method', sort: 9, status: 1, icon: '⌨️' },
  { name: '浏览器', slug: 'browser', sort: 10, status: 1, icon: '🌍' }
]

const softwares = [
  {
    name: 'Chrome 浏览器', slug: 'chrome-browser', version: '126.0', size: '95MB',
    description: 'Google Chrome 是一款快速、安全且免费的网络浏览器，专为现代网络打造。',
    features: ['极速浏览体验', '安全防护', '丰富扩展程序', '多设备同步'],
    screenshots: [],
    download_url: 'https://www.google.com/chrome/',
    download_count: 125680, view_count: 234560,
    rating: 4.8, rating_count: 3420,
    status: 1, is_featured: 1,
    seo_title: 'Chrome浏览器官方下载 - 谷歌浏览器最新版',
    seo_keywords: 'Chrome浏览器,谷歌浏览器,浏览器下载',
    seo_description: 'Chrome浏览器官方下载，极速浏览，安全防护，百万扩展插件。'
  },
  {
    name: 'WPS Office', slug: 'wps-office', version: '11.1', size: '256MB',
    description: 'WPS Office 是一款功能强大的办公软件，支持文字、表格、演示等多种文档格式。',
    features: ['免费使用', '多格式兼容', '云文档同步', '模板丰富'],
    screenshots: [],
    download_url: 'https://www.wps.cn/',
    download_count: 98760, view_count: 156780,
    rating: 4.6, rating_count: 2180,
    status: 1, is_featured: 1
  },
  {
    name: 'Photoshop', slug: 'photoshop', version: '2024', size: '3.2GB',
    description: 'Adobe Photoshop 是业界标准的图像编辑软件，为设计师提供强大的创意工具。',
    features: ['专业级修图', 'AI生成式填充', '丰富滤镜', '图层管理'],
    screenshots: [],
    download_url: 'https://www.adobe.com/products/photoshop.html',
    download_count: 87650, view_count: 198760,
    rating: 4.9, rating_count: 4560,
    status: 1, is_featured: 1
  },
  {
    name: 'VS Code', slug: 'vs-code', version: '1.92', size: '120MB',
    description: 'Visual Studio Code 是一款免费开源的现代化轻量级代码编辑器。',
    features: ['免费开源', '智能提示', '丰富插件', '内置Git'],
    screenshots: [],
    download_url: 'https://code.visualstudio.com/',
    download_count: 156780, view_count: 289650,
    rating: 4.9, rating_count: 5230,
    status: 1, is_featured: 1
  },
  {
    name: '360安全卫士', slug: '360-safe', version: '14.0', size: '180MB',
    description: '360安全卫士是国内知名的电脑安全防护软件，提供全方位的安全保护。',
    features: ['病毒查杀', '系统清理', '优化加速', '漏洞修复'],
    screenshots: [],
    download_url: 'https://www.360.cn/',
    download_count: 234560, view_count: 345670,
    rating: 4.3, rating_count: 1890,
    status: 1, is_featured: 1
  },
  {
    name: '迅雷', slug: 'xunlei', version: '12.0', size: '85MB',
    description: '迅雷是一款老牌下载工具，支持多协议下载，速度快，资源丰富。',
    features: ['高速下载', '边下边播', '云盘存储', '资源搜索'],
    screenshots: [],
    download_url: 'https://www.xunlei.com/',
    download_count: 178960, view_count: 267890,
    rating: 4.2, rating_count: 1560,
    status: 1, is_featured: 1
  },
  {
    name: 'PotPlayer', slug: 'potplayer', version: '1.7', size: '45MB',
    description: 'PotPlayer 是一款强大的多媒体播放器，支持几乎所有格式的音视频文件。',
    features: ['全格式支持', '高清播放', '字幕支持', '界面简洁'],
    screenshots: [],
    download_url: '',
    download_count: 145670, view_count: 198760,
    rating: 4.8, rating_count: 3240,
    status: 1, is_featured: 0
  },
  {
    name: 'WinRAR', slug: 'winrar', version: '6.24', size: '5MB',
    description: 'WinRAR 是一款经典的压缩解压软件，支持 RAR、ZIP 等多种格式。',
    features: ['高压缩比', '分卷压缩', '密码保护', '修复压缩包'],
    screenshots: [],
    download_url: '',
    download_count: 198760, view_count: 256780,
    rating: 4.7, rating_count: 2890,
    status: 1, is_featured: 0
  },
  {
    name: '搜狗输入法', slug: 'sogou-input', version: '13.7', size: '68MB',
    description: '搜狗输入法是国内最流行的输入法之一，词库丰富，智能联想。',
    features: ['智能组词', '皮肤丰富', '手写输入', '翻译功能'],
    screenshots: [],
    download_url: '',
    download_count: 289650, view_count: 356780,
    rating: 4.5, rating_count: 2340,
    status: 1, is_featured: 0
  },
  {
    name: 'CCleaner', slug: 'ccleaner', version: '6.0', size: '35MB',
    description: 'CCleaner 是一款系统清理优化工具，清理垃圾文件，提升电脑性能。',
    features: ['垃圾清理', '注册表修复', '启动项管理', '软件卸载'],
    screenshots: [],
    download_url: '',
    download_count: 112340, view_count: 156780,
    rating: 4.5, rating_count: 1670,
    status: 1, is_featured: 0
  },
  {
    name: 'Firefox 浏览器', slug: 'firefox', version: '128.0', size: '88MB',
    description: 'Mozilla Firefox 是一款开源浏览器，注重隐私保护，速度快。',
    features: ['隐私保护', '开源免费', '扩展丰富', '同步功能'],
    screenshots: [],
    download_url: '',
    download_count: 89760, view_count: 123450,
    rating: 4.7, rating_count: 2130,
    status: 1, is_featured: 0
  },
  {
    name: 'Figma', slug: 'figma', version: '124.0', size: '150MB',
    description: 'Figma 是一款基于云端的设计工具，支持团队协作，UI/UX 设计首选。',
    features: ['云端协作', '实时同步', '组件库', '原型设计'],
    screenshots: [],
    download_url: '',
    download_count: 67890, view_count: 145670,
    rating: 4.9, rating_count: 3780,
    status: 1, is_featured: 0
  },
  {
    name: 'Everything', slug: 'everything', version: '1.4.1', size: '2MB',
    description: 'Everything 是一款快速文件搜索工具，秒级搜索全电脑文件。',
    features: ['秒级搜索', '轻量小巧', '实时索引', '正则支持'],
    screenshots: [],
    download_url: '',
    download_count: 134560, view_count: 178900,
    rating: 4.9, rating_count: 4120,
    status: 1, is_featured: 0
  },
  {
    name: '网易云音乐', slug: 'netease-music', version: '3.0', size: '120MB',
    description: '网易云音乐是一款音乐播放器，拥有海量曲库，个性化推荐。',
    features: ['海量曲库', '个性化推荐', '歌单丰富', '评论互动'],
    screenshots: [],
    download_url: '',
    download_count: 256780, view_count: 312450,
    rating: 4.6, rating_count: 3560,
    status: 1, is_featured: 0
  },
  {
    name: 'Notepad++', slug: 'notepad-plus-plus', version: '8.6', size: '12MB',
    description: 'Notepad++ 是一款免费的文本编辑器，支持多种编程语言语法高亮。',
    features: ['免费开源', '语法高亮', '多标签页', '插件扩展'],
    screenshots: [],
    download_url: '',
    download_count: 167890, view_count: 201230,
    rating: 4.8, rating_count: 3010,
    status: 1, is_featured: 0
  }
]

const ads = [
  { name: '顶部横幅', position: 'top_banner', sort: 1, status: 1, ad_code: '<div style="height:80px;background:linear-gradient(90deg,#00d4ff22,#ff00ff22);border:1px solid #00d4ff44;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#00d4ff;">广告位 - 顶部横幅（可在后台配置）</div>' },
  { name: '侧边栏广告', position: 'sidebar', sort: 2, status: 1, ad_code: '<div style="height:200px;background:linear-gradient(180deg,#00d4ff22,#ff00ff22);border:1px solid #00d4ff44;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#00d4ff;">广告位 - 侧边栏</div>' },
  { name: '详情页底部', position: 'detail_bottom', sort: 3, status: 1, ad_code: '<div style="height:100px;background:linear-gradient(90deg,#ff00ff22,#00d4ff22);border:1px solid #ff00ff44;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#ff00ff;">广告位 - 详情页底部</div>' }
]

const comments = [
  { software_id: '1', user_id: '2', user: { id: '2', username: 'testuser' }, content: '非常好用，速度快，插件多，一直用Chrome！', rating: 5, status: 1 },
  { software_id: '1', user_id: '3', user: { id: '3', username: 'techfan' }, content: '浏览器界的标杆，内存控制也越来越好了', rating: 4, status: 1 },
  { software_id: '4', user_id: '4', user: { id: '4', username: 'devguy' }, content: '最好用的代码编辑器，没有之一！', rating: 5, status: 1 }
]

exports.main = async (event, context) => {
  try {
    const now = new Date()

    const adminPassword = bcrypt.hashSync('admin123', 10)
    const testPassword = bcrypt.hashSync('123456', 10)

    const users = [
      { username: 'admin', email: 'admin@example.com', password: adminPassword, role: 'admin', level: 10, points: 9999, status: 1, create_time: now, update_time: now },
      { username: 'testuser', email: 'test@example.com', password: testPassword, role: 'user', level: 3, points: 200, status: 1, create_time: now, update_time: now },
      { username: 'techfan', email: 'tech@example.com', password: testPassword, role: 'user', level: 5, points: 580, status: 1, create_time: now, update_time: now },
      { username: 'designer', email: 'design@example.com', password: testPassword, role: 'user', level: 2, points: 120, status: 1, create_time: now, update_time: now }
    ]

    const userRes = await db.collection('users').add(users)
    const userIds = userRes.idList || userRes.ids || []

    const catRes = await db.collection('categories').add(categories.map(c => ({ ...c, create_time: now, update_time: now })))
    const catIds = catRes.idList || catRes.ids || []

    const softwareData = softwares.map((s, i) => ({
      ...s,
      category_id: catIds[i % catIds.length],
      category: {
        id: catIds[i % catIds.length],
        name: categories[i % categories.length].name,
        slug: categories[i % categories.length].slug
      },
      create_time: now,
      update_time: now
    }))

    const softRes = await db.collection('softwares').add(softwareData)
    const softIds = softRes.idList || softRes.ids || []

    const adRes = await db.collection('ads').add(ads.map(a => ({ ...a, create_time: now, update_time: now })))

    const commentData = comments.map((c, i) => ({
      ...c,
      software_id: softIds[i % softIds.length],
      create_time: now
    }))
    await db.collection('comments').add(commentData)

    const submissions = [
      { software_name: '新软件A', version: '1.0', user_id: userIds[1], user: { id: userIds[1], username: 'testuser' }, description: '这是一个测试投稿的软件', download_url: 'https://example.com', status: 0, create_time: now },
      { software_name: '新软件B', version: '2.0', user_id: userIds[2], user: { id: userIds[2], username: 'techfan' }, description: '另一个投稿的软件描述', download_url: 'https://example.com', status: 1, create_time: now }
    ]
    await db.collection('submissions').add(submissions)

    const settings = {
      site_name: 'SoftHub 资源站',
      site_desc: '最专业的软件下载站',
      site_keywords: '软件下载,免费软件,绿色软件',
      icp: '',
      contact_email: 'admin@example.com'
    }
    await db.collection('settings').doc('site').set(settings)

    return {
      code: 200,
      message: '数据库初始化成功',
      data: {
        users: userIds.length,
        categories: catIds.length,
        softwares: softIds.length,
        ads: adRes.idList ? adRes.idList.length : 0,
        admin_account: 'admin / admin123'
      }
    }
  } catch (err) {
    return {
      code: 500,
      message: '初始化失败: ' + err.message,
      error: err.stack
    }
  }
}
