# 软件资源站 - 部署指南

## 项目结构

```
资源站/
├── frontend/        # 前端 Vue 3 项目
│   └── vercel.json  # Vercel 部署配置
├── backend/         # 后端 Node.js + Express 项目
│   └── railway.json # Railway 部署配置
└── DEPLOY.md        # 本文档
```

## 部署架构

- **前端**：Vercel（免费）
- **后端**：Railway（免费额度 $5/月）
- **数据库**：Railway MySQL（免费额度内）
- **域名**：www.xiaomoge.cn.mt

---

## 第一步：GitHub 仓库准备

### 1.1 创建 GitHub 仓库

1. 登录 https://github.com
2. 点击右上角「+」→「New repository」
3. 填写仓库名（如 `resource-station`）
4. 选择「Public」或「Private」
5. 不要勾选「Initialize this repository with...」
6. 点击「Create repository」

### 1.2 推送代码到 GitHub

```bash
# 进入项目目录
cd d:\桌面\资源站

# 添加所有文件
git add .

# 首次提交
git commit -m "Initial commit"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/resource-station.git

# 推送到 main 分支
git branch -M main
git push -u origin main
```

---

## 第二步：部署数据库（Railway MySQL）

### 2.1 注册 Railway

1. 访问 https://railway.app
2. 用 GitHub 账号登录
3. 点击「Start a New Project」
4. 选择「Provision MySQL」
5. 等待数据库创建完成

### 2.2 获取数据库连接信息

创建完成后，在 MySQL 服务的「Variables」选项卡中找到：

```
DATABASE_URL=mysql://root:xxx@xxx.railway.app:xxx/railway
```

或者单独的：
- `MYSQLHOST` - 数据库主机
- `MYSQLPORT` - 端口
- `MYSQLUSER` - 用户名
- `MYSQLPASSWORD` - 密码
- `MYSQLDATABASE` - 数据库名

---

## 第三步：部署后端（Railway）

### 3.1 创建后端服务

1. 在 Railway 项目中点击「New」→「GitHub Repo」
2. 选择你的 GitHub 仓库
3. 配置部署选项：
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run start`

### 3.2 配置环境变量

在后端服务的「Variables」中添加：

```
PORT=3000
DB_HOST=你的数据库主机
DB_PORT=数据库端口
DB_USER=数据库用户名
DB_PASSWORD=数据库密码
DB_NAME=数据库名
JWT_SECRET=你的JWT密钥（随便填一串随机字符）
```

> 注意：数据库信息要和第二步的 MySQL 一致

### 3.3 初始化数据库

部署成功后，在 Railway 控制台中打开后端服务的终端，执行：

```bash
npm run init-db
```

这会创建表结构和默认管理员账号（admin / admin123）。

### 3.4 获取后端地址

部署成功后，Railway 会给你一个域名，例如：
```
https://resource-station-backend-production.up.railway.app
```

测试一下：访问 `https://你的后端地址/api/health`，应该返回 `{"code":200,"message":"ok","data":{"status":"running"}}`

---

## 第四步：部署前端（Vercel）

### 4.1 注册 Vercel

1. 访问 https://vercel.com
2. 用 GitHub 账号登录
3. 点击「Add New...」→「Project」
4. 选择你的 GitHub 仓库

### 4.2 配置项目

- **Framework Preset**: Vite
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### 4.3 配置环境变量

在「Environment Variables」中添加：

```
VITE_API_BASE_URL=https://你的后端地址/api
```

> 把「你的后端地址」替换成第三步获取的 Railway 后端地址

### 4.4 部署

点击「Deploy」，等待部署完成。

部署成功后，Vercel 会给你一个域名，例如：
```
https://resource-station.vercel.app
```

---

## 第五步：绑定域名

### 5.1 前端绑定域名

1. 在 Vercel 项目中点击「Settings」→「Domains」
2. 输入 `www.xiaomoge.cn.mt`，点击「Add」
3. Vercel 会告诉你需要添加的 DNS 记录

### 5.2 配置 DNS

登录你的域名注册商（Namecheap/GoDaddy 等），添加以下 DNS 记录：

| 类型 | 主机记录 | 记录值 | TTL |
|------|---------|--------|-----|
| CNAME | www | cname.vercel-dns.com | 自动 |

> 如果你想让根域名 `xiaomoge.cn.mt` 也能访问，需要添加 A 记录指向 Vercel 的 IP

### 5.3 等待 DNS 生效

DNS 生效通常需要几分钟到几小时。生效后，Vercel 会自动配置 HTTPS 证书。

---

## 第六步：测试

### 6.1 前台测试

访问 `https://www.xiaomoge.cn.mt`，检查：
- 首页是否正常显示
- 软件列表是否加载
- 详情页是否正常
- 搜索功能是否可用

### 6.2 后台测试

1. 访问 `https://www.xiaomoge.cn.mt/login`
2. 使用管理员账号登录：`admin / admin123`
3. 点击右上角头像 →「后台管理」
4. 检查各功能是否正常

---

## 常见问题

### Q: 部署后前端请求不到后端？
A: 检查 `VITE_API_BASE_URL` 是否配置正确，后端是否允许跨域（已配置 CORS）。

### Q: 数据库连接失败？
A: 确认环境变量中的数据库地址、端口、用户名、密码是否正确，Railway 的 MySQL 是否处于运行状态。

### Q: 域名访问不了？
A: 检查 DNS 记录是否正确，可用 `nslookup www.xiaomoge.cn.mt` 测试。

### Q: Railway 免费额度够用吗？
A: 初期流量小的话完全够用。$5 免费额度大约可以支持：
- 1 个后端服务（$5/月起步价）
- 1 个 MySQL 数据库（包含在服务内或单独计费）
- 100GB 流量

如果流量大了，可以升级到付费计划。

---

## 备用方案：Vercel 部署后端

如果不想用 Railway，也可以用 Vercel Serverless Functions 部署后端：

1. 把后端代码移到 `api/` 目录（Vercel 约定）
2. 每个路由文件对应一个函数
3. 数据库用 PlanetScale 或 Neon（Serverless MySQL/PostgreSQL）

但这种方式需要改造后端代码，不如 Railway 简单直接，推荐用 Railway。
