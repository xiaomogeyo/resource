<template>
  <div class="admin-layout">
    <el-container>
      <el-aside :width="collapsed ? '64px' : '220px'" class="aside">
        <div class="logo">
          <span v-if="!collapsed">SoftHub 后台</span>
          <span v-else class="logo-sm">S</span>
        </div>
        <el-menu
          :default-active="activeMenu"
          :collapse="collapsed"
          :collapse-transition="false"
          router
          background-color="#0a0a1a"
          text-color="#aaa"
          active-text-color="#00d4ff"
          class="menu"
        >
          <el-menu-item index="/admin">
            <el-icon><Odometer /></el-icon>
            <template #title>仪表盘</template>
          </el-menu-item>
          <el-menu-item index="/admin/software">
            <el-icon><Monitor /></el-icon>
            <template #title>软件管理</template>
          </el-menu-item>
          <el-menu-item index="/admin/category">
            <el-icon><Menu /></el-icon>
            <template #title>分类管理</template>
          </el-menu-item>
          <el-menu-item index="/admin/submissions">
            <el-icon><Edit /></el-icon>
            <template #title>投稿审核</template>
          </el-menu-item>
          <el-menu-item index="/admin/comments">
            <el-icon><ChatDotRound /></el-icon>
            <template #title>评论管理</template>
          </el-menu-item>
          <el-menu-item index="/admin/users">
            <el-icon><User /></el-icon>
            <template #title>用户管理</template>
          </el-menu-item>
          <el-menu-item index="/admin/ads">
            <el-icon><Picture /></el-icon>
            <template #title>广告管理</template>
          </el-menu-item>
          <el-menu-item index="/admin/settings">
            <el-icon><Setting /></el-icon>
            <template #title>系统设置</template>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <el-container>
        <el-header class="header">
          <div class="header-left">
            <el-icon class="collapse-btn" @click="collapsed = !collapsed">
              <Fold v-if="!collapsed" />
              <Expand v-else />
            </el-icon>
          </div>
          <div class="header-right">
            <el-dropdown @command="handleCommand">
              <span class="user-info">
                <el-avatar :size="32">{{ userStore.userInfo?.username?.[0]?.toUpperCase() }}</el-avatar>
                <span class="username">{{ userStore.userInfo?.username }}</span>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="home">返回首页</el-dropdown-item>
                  <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>
        
        <el-main class="main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Odometer, Monitor, Menu, Edit, ChatDotRound, User, Picture, Setting,
  Fold, Expand
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const collapsed = ref(false)

const activeMenu = computed(() => route.path)

function handleCommand(command) {
  switch (command) {
    case 'home':
      router.push('/')
      break
    case 'logout':
      ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        userStore.logout()
        ElMessage.success('已退出登录')
        router.push('/login')
      }).catch(() => {})
      break
  }
}
</script>

<style scoped>
.admin-layout {
  height: 100vh;
}

.aside {
  background: #0a0a1a;
  border-right: 1px solid rgba(0, 200, 255, 0.15);
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
}

:deep(.el-aside) {
  background: #0a0a1a;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #00d4ff;
  font-size: 16px;
  font-weight: 600;
  border-bottom: 1px solid rgba(0, 200, 255, 0.15);
  flex-shrink: 0;
}

.logo-sm {
  font-size: 22px;
  background: linear-gradient(135deg, #00d4ff, #7b2dff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.menu {
  border: none;
  height: calc(100vh - 60px);
}

:deep(.el-menu) {
  border-right: none;
}

:deep(.el-menu-item) {
  margin: 4px 8px;
  border-radius: 6px;
}

:deep(.el-menu-item.is-active) {
  background: rgba(0, 200, 255, 0.1) !important;
}

:deep(.el-menu-item:hover) {
  background: rgba(0, 200, 255, 0.05) !important;
}

.header {
  background: #0a0a1a;
  border-bottom: 1px solid rgba(0, 200, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 60px;
}

:deep(.el-header) {
  background: #0a0a1a;
  border-bottom: 1px solid rgba(0, 200, 255, 0.15);
  padding: 0;
  height: 60px;
}

.collapse-btn {
  font-size: 20px;
  color: #aaa;
  cursor: pointer;
  transition: color 0.2s;
}

.collapse-btn:hover {
  color: #00d4ff;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.username {
  color: #e0e0e0;
  font-size: 14px;
}

.main {
  background: var(--bg-primary);
  padding: 20px;
  min-height: calc(100vh - 60px);
}

:deep(.el-main) {
  padding: 20px;
  background: var(--bg-primary);
}
</style>
