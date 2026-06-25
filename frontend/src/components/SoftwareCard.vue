<template>
  <div class="software-card card" @click="handleClick">
    <div class="card-icon">
      <el-icon><Monitor /></el-icon>
    </div>
    <div class="card-name">{{ software.name }}</div>
    <div class="card-meta">
      <span>{{ software.category?.name || '未知' }}</span>
      <span class="dot">·</span>
      <span>{{ software.size }}</span>
    </div>
    <div class="card-footer">
      <div class="download-count">
        <el-icon><Download /></el-icon>
        <span>{{ formatCount(software.download_count) }}</span>
      </div>
      <span class="download-btn">下载</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Monitor, Download } from '@element-plus/icons-vue'

const props = defineProps({
  software: {
    type: Object,
    required: true
  }
})

const router = useRouter()

function handleClick() {
  router.push(`/software/${props.software.id}`)
}

function formatCount(num) {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num
}
</script>

<style scoped>
.software-card {
  padding: 16px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.card-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, rgba(0, 200, 255, 0.3), rgba(120, 100, 255, 0.3));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  font-size: 24px;
  color: var(--accent-primary);
  box-shadow: 0 0 15px rgba(0, 150, 255, 0.2);
}

.card-name {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-meta {
  font-size: 12px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
}

.dot {
  opacity: 0.5;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.download-count {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-muted);
}

.download-btn {
  background: var(--accent-gradient);
  color: #fff;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
}
</style>
