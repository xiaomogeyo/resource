const categories = [
  { id: 1, name: '系统工具', slug: 'system-tools', sort: 1, status: 1, icon: '💻' },
  { id: 2, name: '办公软件', slug: 'office', sort: 2, status: 1, icon: '📊' },
  { id: 3, name: '设计创意', slug: 'design', sort: 3, status: 1, icon: '🎨' },
  { id: 4, name: '网络工具', slug: 'network', sort: 4, status: 1, icon: '🌐' },
  { id: 5, name: '影音播放', slug: 'media', sort: 5, status: 1, icon: '🎵' },
  { id: 6, name: '安全防护', slug: 'security', sort: 6, status: 1, icon: '🛡️' },
  { id: 7, name: '开发工具', slug: 'dev-tools', sort: 7, status: 1, icon: '⚙️' },
  { id: 8, name: '压缩解压', slug: 'compression', sort: 8, status: 1, icon: '📦' },
  { id: 9, name: '输入法', slug: 'input-method', sort: 9, status: 1, icon: '⌨️' },
  { id: 10, name: '浏览器', slug: 'browser', sort: 10, status: 1, icon: '🌍' }
]

const softwares = [
  {
    id: 1, name: 'Chrome 浏览器', slug: 'chrome-browser', version: '126.0', size: '95MB',
    category_id: 10, category: { id: 10, name: '浏览器', slug: 'browser' },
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
    id: 2, name: 'WPS Office', slug: 'wps-office', version: '11.1', size: '256MB',
    category_id: 2, category: { id: 2, name: '办公软件', slug: 'office' },
    description: 'WPS Office 是一款功能强大的办公软件，支持文字、表格、演示等多种文档格式。',
    features: ['免费使用', '多格式兼容', '云文档同步', '模板丰富'],
    screenshots: [],
    download_url: 'https://www.wps.cn/',
    download_count: 98760, view_count: 156780,
    rating: 4.6, rating_count: 2180,
    status: 1, is_featured: 1,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 3, name: 'Photoshop', slug: 'photoshop', version: '2024', size: '3.2GB',
    category_id: 3, category: { id: 3, name: '设计创意', slug: 'design' },
    description: 'Adobe Photoshop 是业界标准的图像编辑软件，为设计师提供强大的创意工具。',
    features: ['专业级修图', 'AI生成式填充', '丰富滤镜', '图层管理'],
    screenshots: [],
    download_url: 'https://www.adobe.com/products/photoshop.html',
    download_count: 87650, view_count: 198760,
    rating: 4.9, rating_count: 4560,
    status: 1, is_featured: 1,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 4, name: 'VS Code', slug: 'vs-code', version: '1.92', size: '120MB',
    category_id: 7, category: { id: 7, name: '开发工具', slug: 'dev-tools' },
    description: 'Visual Studio Code 是一款免费开源的现代化轻量级代码编辑器。',
    features: ['免费开源', '智能提示', '丰富插件', '内置Git'],
    screenshots: [],
    download_url: 'https://code.visualstudio.com/',
    download_count: 156780, view_count: 289650,
    rating: 4.9, rating_count: 5230,
    status: 1, is_featured: 1,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 5, name: '360安全卫士', slug: '360-safe', version: '14.0', size: '180MB',
    category_id: 6, category: { id: 6, name: '安全防护', slug: 'security' },
    description: '360安全卫士是国内知名的电脑安全防护软件，提供全方位的安全保护。',
    features: ['病毒查杀', '系统清理', '优化加速', '漏洞修复'],
    screenshots: [],
    download_url: 'https://www.360.cn/',
    download_count: 234560, view_count: 345670,
    rating: 4.3, rating_count: 1890,
    status: 1, is_featured: 1,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 6, name: '迅雷', slug: 'xunlei', version: '12.0', size: '85MB',
    category_id: 4, category: { id: 4, name: '网络工具', slug: 'network' },
    description: '迅雷是一款老牌下载工具，支持多协议下载，速度快，资源丰富。',
    features: ['高速下载', '边下边播', '云盘存储', '资源搜索'],
    screenshots: [],
    download_url: 'https://www.xunlei.com/',
    download_count: 178960, view_count: 267890,
    rating: 4.2, rating_count: 1560,
    status: 1, is_featured: 1,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 7, name: 'PotPlayer', slug: 'potplayer', version: '1.7', size: '45MB',
    category_id: 5, category: { id: 5, name: '影音播放', slug: 'media' },
    description: 'PotPlayer 是一款强大的多媒体播放器，支持几乎所有格式的音视频文件。',
    features: ['全格式支持', '高清播放', '字幕支持', '界面简洁'],
    screenshots: [],
    download_url: '',
    download_count: 145670, view_count: 198760,
    rating: 4.8, rating_count: 3240,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 8, name: 'WinRAR', slug: 'winrar', version: '6.24', size: '5MB',
    category_id: 8, category: { id: 8, name: '压缩解压', slug: 'compression' },
    description: 'WinRAR 是一款经典的压缩解压软件，支持 RAR、ZIP 等多种格式。',
    features: ['高压缩比', '分卷压缩', '密码保护', '修复压缩包'],
    screenshots: [],
    download_url: '',
    download_count: 198760, view_count: 256780,
    rating: 4.7, rating_count: 2890,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 9, name: '搜狗输入法', slug: 'sogou-input', version: '13.7', size: '68MB',
    category_id: 9, category: { id: 9, name: '输入法', slug: 'input-method' },
    description: '搜狗输入法是国内最流行的输入法之一，词库丰富，智能联想。',
    features: ['智能组词', '皮肤丰富', '手写输入', '翻译功能'],
    screenshots: [],
    download_url: '',
    download_count: 289650, view_count: 356780,
    rating: 4.5, rating_count: 2340,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 10, name: 'CCleaner', slug: 'ccleaner', version: '6.0', size: '35MB',
    category_id: 1, category: { id: 1, name: '系统工具', slug: 'system-tools' },
    description: 'CCleaner 是一款系统清理优化工具，清理垃圾文件，提升电脑性能。',
    features: ['垃圾清理', '注册表修复', '启动项管理', '软件卸载'],
    screenshots: [],
    download_url: '',
    download_count: 112340, view_count: 156780,
    rating: 4.5, rating_count: 1670,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 11, name: 'Firefox 浏览器', slug: 'firefox', version: '128.0', size: '88MB',
    category_id: 10, category: { id: 10, name: '浏览器', slug: 'browser' },
    description: 'Mozilla Firefox 是一款开源浏览器，注重隐私保护，速度快。',
    features: ['隐私保护', '开源免费', '扩展丰富', '同步功能'],
    screenshots: [],
    download_url: '',
    download_count: 89760, view_count: 123450,
    rating: 4.7, rating_count: 2130,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 12, name: 'Figma', slug: 'figma', version: '124.0', size: '150MB',
    category_id: 3, category: { id: 3, name: '设计创意', slug: 'design' },
    description: 'Figma 是一款基于云端的设计工具，支持团队协作，UI/UX 设计首选。',
    features: ['云端协作', '实时同步', '组件库', '原型设计'],
    screenshots: [],
    download_url: '',
    download_count: 67890, view_count: 145670,
    rating: 4.9, rating_count: 3780,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 13, name: 'Everything', slug: 'everything', version: '1.4.1', size: '2MB',
    category_id: 1, category: { id: 1, name: '系统工具', slug: 'system-tools' },
    description: 'Everything 是一款快速文件搜索工具，秒级搜索全电脑文件。',
    features: ['秒级搜索', '轻量小巧', '实时索引', '正则支持'],
    screenshots: [],
    download_url: '',
    download_count: 134560, view_count: 178900,
    rating: 4.9, rating_count: 4120,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 14, name: '网易云音乐', slug: 'netease-music', version: '3.0', size: '120MB',
    category_id: 5, category: { id: 5, name: '影音播放', slug: 'media' },
    description: '网易云音乐是一款音乐播放器，拥有海量曲库，个性化推荐。',
    features: ['海量曲库', '个性化推荐', '歌单丰富', '评论互动'],
    screenshots: [],
    download_url: '',
    download_count: 256780, view_count: 312450,
    rating: 4.6, rating_count: 3560,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  },
  {
    id: 15, name: 'Notepad++', slug: 'notepad-plus-plus', version: '8.6', size: '12MB',
    category_id: 7, category: { id: 7, name: '开发工具', slug: 'dev-tools' },
    description: 'Notepad++ 是一款免费的文本编辑器，支持多种编程语言语法高亮。',
    features: ['免费开源', '语法高亮', '多标签页', '插件扩展'],
    screenshots: [],
    download_url: '',
    download_count: 167890, view_count: 201230,
    rating: 4.8, rating_count: 3010,
    status: 1, is_featured: 0,
    seo_title: '', seo_keywords: '', seo_description: ''
  }
]

const ads = [
  { id: 1, name: '顶部横幅', position: 'top_banner', sort: 1, status: 1, ad_code: '<div style="height:80px;background:linear-gradient(90deg,#00d4ff22,#ff00ff22);border:1px solid #00d4ff44;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#00d4ff;">广告位 - 顶部横幅（可在后台配置）</div>' },
  { id: 2, name: '侧边栏广告', position: 'sidebar', sort: 2, status: 1, ad_code: '<div style="height:200px;background:linear-gradient(180deg,#00d4ff22,#ff00ff22);border:1px solid #00d4ff44;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#00d4ff;">广告位 - 侧边栏</div>' },
  { id: 3, name: '详情页底部', position: 'detail_bottom', sort: 3, status: 1, ad_code: '<div style="height:100px;background:linear-gradient(90deg,#ff00ff22,#00d4ff22);border:1px solid #ff00ff44;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#ff00ff;">广告位 - 详情页底部</div>' }
]

const comments = [
  { id: 1, software_id: 1, user_id: 1, user: { id: 1, username: 'testuser' }, content: '非常好用，速度快，插件多，一直用Chrome！', rating: 5, status: 1, create_time: '2024-06-20 10:30:00' },
  { id: 2, software_id: 1, user_id: 2, user: { id: 2, username: 'techfan' }, content: '浏览器界的标杆，内存控制也越来越好了', rating: 4, status: 1, create_time: '2024-06-18 15:20:00' },
  { id: 3, software_id: 4, user_id: 3, user: { id: 3, username: 'devguy' }, content: '最好用的代码编辑器，没有之一！', rating: 5, status: 1, create_time: '2024-06-15 09:45:00' }
]

const submissions = [
  { id: 1, software_name: '新软件A', version: '1.0', user_id: 1, user: { id: 1, username: 'testuser' }, description: '这是一个测试投稿的软件', download_url: 'https://example.com', status: 0, create_time: '2024-06-24 14:00:00' },
  { id: 2, software_name: '新软件B', version: '2.0', user_id: 2, user: { id: 2, username: 'techfan' }, description: '另一个投稿的软件描述', download_url: 'https://example.com', status: 1, create_time: '2024-06-20 10:00:00' }
]

const users = [
  { id: 1, username: 'admin', email: 'admin@example.com', role: 'admin', level: 10, points: 9999, status: 1, create_time: '2024-01-01 00:00:00' },
  { id: 2, username: 'testuser', email: 'test@example.com', role: 'user', level: 3, points: 200, status: 1, create_time: '2024-03-15 12:00:00' },
  { id: 3, username: 'techfan', email: 'tech@example.com', role: 'user', level: 5, points: 580, status: 1, create_time: '2024-02-20 09:30:00' },
  { id: 4, username: 'designer', email: 'design@example.com', role: 'user', level: 2, points: 120, status: 1, create_time: '2024-04-10 16:45:00' },
  { id: 5, username: 'downloader', email: 'down@example.com', role: 'user', level: 8, points: 1500, status: 0, create_time: '2024-01-20 11:20:00' }
]

function paginate(list, page, page_size) {
  const start = (page - 1) * page_size
  return {
    list: list.slice(start, start + page_size),
    total: list.length,
    page,
    page_size
  }
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*'
  })
  res.end(JSON.stringify(data))
}

function success(data) {
  return { code: 200, message: 'success', data }
}

const mockHandlers = {
  'GET /category/list': () => success(categories),

  'GET /software/hot': (params) => {
    const limit = parseInt(params.limit) || 10
    const list = [...softwares].sort((a, b) => b.download_count - a.download_count).slice(0, limit)
    return success(list)
  },

  'GET /software/newest': (params) => {
    const limit = parseInt(params.limit) || 10
    const list = [...softwares].sort((a, b) => b.id - a.id).slice(0, limit)
    return success(list)
  },

  'GET /software/featured': (params) => {
    const limit = parseInt(params.limit) || 10
    const list = softwares.filter(s => s.is_featured === 1).slice(0, limit)
    return success(list)
  },

  'GET /software/list': (params) => {
    let list = [...softwares]
    if (params.category_id) {
      list = list.filter(s => s.category_id === parseInt(params.category_id))
    }
    if (params.keyword) {
      const kw = params.keyword.toLowerCase()
      list = list.filter(s => s.name.toLowerCase().includes(kw) || s.description.toLowerCase().includes(kw))
    }
    if (params.status !== undefined && params.status !== '') {
      list = list.filter(s => s.status === parseInt(params.status))
    }
    const page = parseInt(params.page) || 1
    const page_size = parseInt(params.page_size) || 20
    return success(paginate(list, page, page_size))
  },

  'GET /software/:id': (params, id) => {
    const item = softwares.find(s => s.id === parseInt(id))
    if (!item) return { code: 404, message: '软件不存在', data: null }
    return success(item)
  },

  'GET /ad/active': () => success(ads.filter(a => a.status === 1)),
  'GET /ad/list': () => success(ads),

  'GET /comment/list': (params) => {
    let list = [...comments]
    if (params.software_id) {
      list = list.filter(c => c.software_id === parseInt(params.software_id))
    }
    if (params.status !== undefined && params.status !== '') {
      list = list.filter(c => c.status === parseInt(params.status))
    }
    const page = parseInt(params.page) || 1
    const page_size = parseInt(params.page_size) || 20
    return success(paginate(list, page, page_size))
  },

  'POST /auth/login': () => success({
    token: 'mock-token-' + Date.now(),
    user: { id: 1, username: 'admin', email: 'admin@example.com', role: 'admin', level: 10, points: 9999 }
  }),

  'POST /auth/register': () => success({
    id: 6, username: 'newuser', email: 'new@example.com', role: 'user', level: 1, points: 0
  }),

  'GET /auth/profile': () => success({
    id: 1, username: 'admin', email: 'admin@example.com', role: 'admin', level: 10, points: 9999, status: 1
  }),

  'GET /admin/dashboard': () => success({
    total_software: softwares.length,
    total_users: users.length,
    total_downloads: softwares.reduce((sum, s) => sum + s.download_count, 0),
    total_views: softwares.reduce((sum, s) => sum + s.view_count, 0),
    today_downloads: 1250,
    today_users: 68,
    hot_software: [...softwares].sort((a, b) => b.download_count - a.download_count).slice(0, 10),
    category_stats: categories.map(cat => ({
      ...cat,
      count: softwares.filter(s => s.category_id === cat.id).length
    })),
    recent_submissions: submissions.slice(0, 5)
  }),

  'GET /admin/submissions': (params) => {
    let list = [...submissions]
    if (params.status !== undefined && params.status !== '') {
      list = list.filter(s => s.status === parseInt(params.status))
    }
    const page = parseInt(params.page) || 1
    const page_size = parseInt(params.page_size) || 20
    return success(paginate(list, page, page_size))
  },

  'GET /admin/users': (params) => {
    let list = [...users]
    if (params.keyword) {
      const kw = params.keyword.toLowerCase()
      list = list.filter(u => u.username.toLowerCase().includes(kw) || u.email.toLowerCase().includes(kw))
    }
    if (params.status !== undefined && params.status !== '') {
      list = list.filter(u => u.status === parseInt(params.status))
    }
    const page = parseInt(params.page) || 1
    const page_size = parseInt(params.page_size) || 20
    return success(paginate(list, page, page_size))
  },

  'POST /software': () => success({ id: Date.now(), name: '新建软件' }),
  'PUT /software/:id': () => success(null),
  'DELETE /software/:id': () => success(null),

  'POST /category': () => success({ id: Date.now(), name: '新分类' }),
  'PUT /category/:id': () => success(null),
  'DELETE /category/:id': () => success(null),

  'POST /ad': () => success({ id: Date.now(), name: '新广告位' }),
  'PUT /ad/:id': () => success(null),
  'DELETE /ad/:id': () => success(null),

  'PUT /comment/:id/status': () => success(null),
  'DELETE /comment/:id': () => success(null),

  'PUT /admin/submissions/:id/review': () => success(null),
  'PUT /admin/users/:id/status': () => success(null),

  'POST /submission': () => success(null),
  'POST /comment': () => success({ id: Date.now() }),
  'POST /software/:id/download': () => success({ download_url: 'https://example.com/download' })
}

module.exports = function mockMiddleware(req, res, next) {
  const url = new URL(req.url, 'http://localhost')
  const path = url.pathname
  const method = req.method.toUpperCase()
  const params = Object.fromEntries(url.searchParams)

  let key = `${method} ${path}`
  let handler = mockHandlers[key]
  let idParam = null

  if (!handler) {
    const parts = path.split('/')
    const lastSegment = parts.pop()
    if (/^\d+$/.test(lastSegment)) {
      parts.push(':id')
      const keyWithParam = `${method} ${parts.join('/')}`
      handler = mockHandlers[keyWithParam]
      idParam = lastSegment
    }
  }

  if (handler) {
    const result = idParam ? handler(params, idParam) : handler(params)
    sendJson(res, 200, result)
    return
  }

  sendJson(res, 404, { code: 404, message: 'API not found', data: null })
}
