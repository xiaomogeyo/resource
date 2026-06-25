<template>
  <header class="header">
    <div class="container">
      <div class="header-inner">
        <div class="logo" @click="$router.push('/')">
          <span class="logo-text">Soft<span class="logo-accent">Hub</span></span>
        </div>
        <nav class="nav-links">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/rank" class="nav-link">排行榜</router-link>
          <router-link to="/submit" class="nav-link">投稿</router-link>
        </nav>
        <div class="header-right">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索软件..."
            class="search-input"
            clearable
            @keyup.enter="handleSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <div class="user-area" v-if="userStore.isLoggedIn">
            <el-dropdown @command="handleCommand">
              <span class="user-name">{{ userStore.userInfo?.username }}</span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                  <el-dropdown-item command="admin" v-if="userStore.isAdmin">后台管理</el-dropdown-item>
                  <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
          <div class="auth-buttons" v-else>
            <router-link to="/login" class="btn-link">登录</router-link>
            <router-link to="/register" class="btn-primary">注册</router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const searchKeyword = ref('')

function handleSearch() {
  if (!searchKeyword.value.trim()) {
    ElMessage.warning('请输入搜索关键词')
    return
  }
  router.push(`/search?q=${encodeURIComponent(searchKeyword.value)}`)
}

function handleCommand(command) {
  switch (command) {
    case 'profile':
      router.push('/user/profile')
      break
    case 'admin':
      router.push('/admin')
      break
    case 'logout':
      userStore.logout()
      ElMessage.success('已退出登录')
      router.push('/')
      break
  }
}
</script>

<style scoped>
.header {
  background: rgba(10, 10, 26, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 200, 255, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo {
  cursor: pointer;
}

.logo-text {
  font-size: 22px;
  font-weight: 700;
  color: var(--accent-primary);
  letter-spacing: 1px;
}

.logo-accent {
  color: var(--accent-secondary);
}

.nav-links {
  display: flex;
  gap: 28px;
}

.nav-link {
  color: var(--text-secondary);
  font-size: 14px;
  transition: color 0.2s;
  text-decoration: none;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--accent-primary);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.search-input {
  width: 220px;
}

:deep(.el-input__wrapper) {
  background: rgba(30, 30, 60, 0.6);
  border: 1px solid rgba(0, 200, 255, 0.3);
  border-radius: 18px;
  box-shadow: none;
}

:deep(.el-input__inner) {
  color: var(--text-primary);
}

.user-area {
  cursor: pointer;
}

.user-name {
  color: var(--accent-primary);
  font-size: 14px;
}

.auth-buttons {
  display: flex;
  gap: 12px;
  align-items: center;
}

.btn-link {
  color: var(--text-secondary);
  font-size: 14px;
  text-decoration: none;
}

.btn-link:hover {
  color: var(--accent-primary);
}

.btn-primary {
  background: var(--accent-gradient);
  color: #fff;
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 13px;
  text-decoration: none;
  box-shadow: 0 0 15px rgba(0, 150, 255, 0.3);
}

.btn-primary:hover {
  box-shadow: 0 0 25px rgba(0, 150, 255, 0.5);
}
</style>
