<template>
  <div class="auth-page">
    <div class="particles-bg"></div>
    <div class="auth-container">
      <div class="auth-card card">
        <div class="auth-header">
          <div class="logo">Soft<span class="logo-accent">Hub</span></div>
          <h2>欢迎回来</h2>
          <p>登录你的账号</p>
          <div class="demo-tip">
            <el-alert
              title="演示模式"
              type="info"
              :closable="false"
              size="small"
              show-icon
            >
              <template #default>
                任意用户名密码均可登录，管理员可访问 <strong>/admin</strong> 后台
              </template>
            </el-alert>
          </div>
        </div>
        <el-form :model="form" :rules="rules" ref="formRef">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="用户名或邮箱" size="large">
              <template #prefix><el-icon><User /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="密码"
              size="large"
              show-password
              @keyup.enter="handleLogin"
            >
              <template #prefix><el-icon><Lock /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-button
            type="primary"
            size="large"
            class="submit-btn"
            @click="handleLogin"
            :loading="loading"
          >
            登录
          </el-button>
        </el-form>
        <div class="auth-footer">
          还没有账号？<router-link to="/register">立即注册</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名或邮箱', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

async function handleLogin() {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
  } catch (e) {
    return
  }
  
  loading.value = true
  try {
    await userStore.login(form.username, form.password)
    ElMessage.success('登录成功')
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch (e) {
    // error handled by interceptor
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.auth-container {
  width: 400px;
  padding: 20px;
  position: relative;
  z-index: 1;
}

.auth-card {
  padding: 40px;
  backdrop-filter: blur(20px);
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.logo {
  font-size: 28px;
  font-weight: 700;
  color: var(--accent-primary);
  margin-bottom: 16px;
}

.logo-accent {
  color: var(--accent-secondary);
}

.auth-header h2 {
  font-size: 22px;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.auth-header p {
  font-size: 14px;
  color: var(--text-muted);
}

.submit-btn {
  width: 100%;
  height: 44px;
  margin-top: 10px;
  background: var(--accent-gradient);
  border: none;
}

.auth-footer {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: var(--text-muted);
}

.auth-footer a {
  color: var(--accent-primary);
  text-decoration: none;
}
</style>
