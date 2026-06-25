<template>
  <div class="rank-page">
    <div class="page-header">
      <h1 class="page-title gradient-text">下载排行榜</h1>
      <p class="page-desc">最受欢迎的软件下载排行</p>
    </div>
    
    <div class="rank-tabs">
      <el-radio-group v-model="rankType" size="large" @change="loadRank">
        <el-radio-button value="total">总排行</el-radio-button>
        <el-radio-button value="week">本周排行</el-radio-button>
        <el-radio-button value="month">本月排行</el-radio-button>
      </el-radio-group>
    </div>
    
    <div class="rank-list card">
      <div
        v-for="(item, index) in rankList"
        :key="item.id"
        class="rank-item"
        @click="$router.push(`/software/${item.id}`)"
      >
        <span class="rank-number" :class="{ top: index < 3 }">{{ index + 1 }}</span>
        <div class="rank-icon">
          <el-icon><Monitor /></el-icon>
        </div>
        <div class="rank-info">
          <div class="rank-name">{{ item.name }}</div>
          <div class="rank-meta">
            <span>{{ item.category?.name }}</span>
            <span class="dot">·</span>
            <span>{{ item.size }}</span>
          </div>
        </div>
        <div class="rank-download">
          <el-icon><Download /></el-icon>
          <span>{{ formatCount(item.download_count) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'
import { Monitor, Download } from '@element-plus/icons-vue'

const rankType = ref('total')
const rankList = ref([])

async function loadRank() {
  try {
    rankList.value = await request.get('/software/hot', { params: { limit: 20 } })
  } catch (e) {}
}

function formatCount(num) {
  if (num >= 10000) return (num / 10000).toFixed(1) + '万'
  return num
}

onMounted(() => {
  loadRank()
})
</script>

<style scoped>
.rank-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-header {
  text-align: center;
  padding: 20px 0;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 8px;
}

.gradient-text {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-desc {
  font-size: 14px;
  color: var(--text-muted);
}

.rank-tabs {
  display: flex;
  justify-content: center;
}

.rank-list {
  padding: 12px;
  backdrop-filter: blur(10px);
}

.rank-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s;
}

.rank-item:hover {
  background: rgba(0, 200, 255, 0.08);
}

.rank-number {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-muted);
  background: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  flex-shrink: 0;
}

.rank-number.top {
  background: var(--accent-gradient);
  color: #fff;
  box-shadow: 0 0 10px rgba(0, 150, 255, 0.5);
}

.rank-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, rgba(0, 200, 255, 0.3), rgba(120, 100, 255, 0.3));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: var(--accent-primary);
  flex-shrink: 0;
}

.rank-info {
  flex: 1;
}

.rank-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.rank-meta {
  font-size: 12px;
  color: var(--text-muted);
  display: flex;
  gap: 4px;
}

.dot {
  opacity: 0.5;
}

.rank-download {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--accent-primary);
  font-weight: 500;
}
</style>
