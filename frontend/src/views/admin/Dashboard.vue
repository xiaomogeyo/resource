<template>
  <div class="dashboard">
    <h2 class="page-title">数据概览</h2>
    
    <div class="stats-grid">
      <div class="stat-card card">
        <div class="stat-icon software">
          <el-icon><Monitor /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.total_software || 0 }}</div>
          <div class="stat-label">软件总数</div>
        </div>
      </div>
      <div class="stat-card card">
        <div class="stat-icon user">
          <el-icon><User /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stats.total_users || 0 }}</div>
          <div class="stat-label">用户总数</div>
        </div>
      </div>
      <div class="stat-card card">
        <div class="stat-icon download">
          <el-icon><Download /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ formatCount(stats.total_downloads || 0) }}</div>
          <div class="stat-label">总下载量</div>
        </div>
      </div>
      <div class="stat-card card">
        <div class="stat-icon view">
          <el-icon><View /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ formatCount(stats.total_views || 0) }}</div>
          <div class="stat-label">总浏览量</div>
        </div>
      </div>
    </div>
    
    <div class="dashboard-grid">
      <div class="panel card">
        <h3 class="panel-title">热门软件 TOP5</h3>
        <div class="hot-list">
          <div v-for="(item, index) in stats.hot_software || []" :key="item.id" class="hot-item">
            <span class="rank" :class="{ top: index < 3 }">{{ index + 1 }}</span>
            <span class="name">{{ item.name }}</span>
            <span class="count">{{ formatCount(item.download_count) }}</span>
          </div>
        </div>
      </div>
      
      <div class="panel card">
        <h3 class="panel-title">分类统计</h3>
        <div class="category-stats">
          <div v-for="item in stats.category_stats || []" :key="item.id" class="cat-item">
            <span class="cat-name">{{ item.name || '未知' }}</span>
            <div class="cat-bar">
              <div class="cat-bar-fill" :style="{ width: getPercent(item.count) + '%' }"></div>
            </div>
            <span class="cat-count">{{ item.count }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="quick-stats card">
      <div class="quick-item">
        <span class="quick-label">今日下载量</span>
        <span class="quick-value">{{ stats.today_downloads || 0 }}</span>
      </div>
      <div class="quick-item">
        <span class="quick-label">今日新增用户</span>
        <span class="quick-value">{{ stats.today_users || 0 }}</span>
      </div>
      <div class="quick-item">
        <span class="quick-label">待审核投稿</span>
        <span class="quick-value warning">{{ stats.recent_submissions?.length || 0 }}</span>
      </div>
      <div class="quick-item">
        <span class="quick-label">软件分类</span>
        <span class="quick-value">{{ stats.category_stats?.length || 0 }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import request from '@/utils/request'
import { Monitor, User, Download, View } from '@element-plus/icons-vue'

const stats = ref({})

async function loadStats() {
  try {
    stats.value = await request.get('/admin/dashboard')
  } catch (e) {}
}

function formatCount(num) {
  if (num >= 10000) return (num / 10000).toFixed(1) + '万'
  return num
}

const maxCatCount = computed(() => {
  const arr = stats.value.category_stats || []
  if (!arr.length) return 1
  return Math.max(...arr.map(i => i.count))
})

function getPercent(count) {
  return Math.round((count / maxCatCount.value) * 100)
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  backdrop-filter: blur(10px);
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}

.stat-icon.software {
  background: rgba(0, 200, 255, 0.2);
  color: #00d4ff;
}

.stat-icon.user {
  background: rgba(120, 100, 255, 0.2);
  color: #7b2dff;
}

.stat-icon.download {
  background: rgba(0, 255, 150, 0.2);
  color: #00ff96;
}

.stat-icon.view {
  background: rgba(255, 180, 0, 0.2);
  color: #ffb400;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 13px;
  color: var(--text-muted);
  margin-top: 4px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.panel {
  padding: 20px;
  backdrop-filter: blur(10px);
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 16px;
}

.hot-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.hot-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.2);
}

.rank {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}

.rank.top {
  background: linear-gradient(135deg, #00d4ff, #7b2dff);
  color: #fff;
}

.name {
  flex: 1;
  color: var(--text-secondary);
  font-size: 14px;
}

.count {
  color: var(--accent-primary);
  font-size: 13px;
  font-weight: 500;
}

.category-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cat-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cat-name {
  width: 80px;
  font-size: 13px;
  color: var(--text-secondary);
}

.cat-bar {
  flex: 1;
  height: 8px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
  overflow: hidden;
}

.cat-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #00d4ff, #7b2dff);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.cat-count {
  width: 40px;
  text-align: right;
  font-size: 13px;
  color: var(--text-muted);
}

.quick-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  padding: 0;
  overflow: hidden;
}

.quick-item {
  padding: 20px;
  text-align: center;
  background: rgba(0, 0, 0, 0.2);
}

.quick-label {
  display: block;
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.quick-value {
  font-size: 20px;
  font-weight: 600;
  color: var(--accent-primary);
}

.quick-value.warning {
  color: #ffb400;
}
</style>
