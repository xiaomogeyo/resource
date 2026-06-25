<template>
  <div class="profile-page">
    <div class="profile-header card">
      <el-avatar :size="80">{{ userStore.userInfo?.username?.[0]?.toUpperCase() }}</el-avatar>
      <div class="user-info">
        <h2 class="username">{{ userStore.userInfo?.username }}</h2>
        <div class="user-meta">
          <span class="level">Lv.{{ userStore.userInfo?.level }}</span>
          <span class="points">{{ userStore.userInfo?.points }} 积分</span>
        </div>
        <div class="user-email">{{ userStore.userInfo?.email }}</div>
      </div>
    </div>
    
    <div class="profile-section card">
      <h3 class="section-title">我的投稿</h3>
      <div class="submission-list">
        <div
          v-for="item in submissions"
          :key="item.id"
          class="submission-item"
        >
          <div class="submission-info">
            <div class="submission-name">{{ item.software_name }}</div>
            <div class="submission-version">{{ item.version }}</div>
          </div>
          <el-tag :type="statusType(item.status)" size="small">
            {{ statusText(item.status) }}
          </el-tag>
        </div>
        <el-empty v-if="!submissions.length" description="暂无投稿" :image-size="80" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import request from '@/utils/request'

const userStore = useUserStore()
const submissions = ref([])

async function loadSubmissions() {
  try {
    const res = await request.get('/submission/my')
    submissions.value = res.list || []
  } catch (e) {}
}

function statusText(status) {
  const map = { 0: '待审核', 1: '已通过', 2: '已拒绝' }
  return map[status] || '未知'
}

function statusType(status) {
  const map = { 0: 'warning', 1: 'success', 2: 'danger' }
  return map[status] || 'info'
}

onMounted(() => {
  loadSubmissions()
})
</script>

<style scoped>
.profile-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 30px;
  backdrop-filter: blur(10px);
}

.user-info {
  flex: 1;
}

.username {
  font-size: 22px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.user-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 6px;
}

.level {
  background: var(--accent-gradient);
  color: #fff;
  padding: 2px 10px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 500;
}

.points {
  color: var(--accent-primary);
  font-size: 14px;
}

.user-email {
  font-size: 13px;
  color: var(--text-muted);
}

.profile-section {
  padding: 24px;
  backdrop-filter: blur(10px);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title::before {
  content: '';
  width: 4px;
  height: 16px;
  background: var(--accent-gradient);
  border-radius: 2px;
}

.submission-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.submission-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: var(--radius-md);
}

.submission-name {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
}

.submission-version {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 2px;
}
</style>
