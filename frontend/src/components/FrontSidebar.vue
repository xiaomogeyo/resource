<template>
  <aside class="sidebar">
    <div class="sidebar-section">
      <h3 class="sidebar-title">软件分类</h3>
      <div class="category-list">
        <router-link
          v-for="cat in categories"
          :key="cat.id"
          :to="`/category/${cat.id}`"
          class="category-item"
        >
          <span class="cat-icon">{{ cat.icon || '📁' }}</span>
          <span>{{ cat.name }}</span>
        </router-link>
      </div>
    </div>
    
    <div class="sidebar-section" v-if="appStore.ads.sidebar_top?.ad_code">
      <div class="ad-box" v-html="appStore.ads.sidebar_top.ad_code"></div>
    </div>
    
    <div class="sidebar-section">
      <h3 class="sidebar-title">下载排行</h3>
      <div class="rank-list">
        <div
          v-for="(item, index) in hotSoftware"
          :key="item.id"
          class="rank-item"
          @click="$router.push(`/software/${item.id}`)"
        >
          <span class="rank-num" :class="{ top: index < 3 }">{{ index + 1 }}</span>
          <span class="rank-name">{{ item.name }}</span>
        </div>
      </div>
    </div>
    
    <div class="sidebar-section" v-if="appStore.ads.sidebar_middle?.ad_code">
      <div class="ad-box" v-html="appStore.ads.sidebar_middle.ad_code"></div>
    </div>
  </aside>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAppStore } from '@/stores/app'
import request from '@/utils/request'

const appStore = useAppStore()
const categories = ref([])
const hotSoftware = ref([])

async function loadCategories() {
  try {
    categories.value = await request.get('/category/list')
  } catch (e) {}
}

async function loadHotSoftware() {
  try {
    hotSoftware.value = await request.get('/software/hot', { params: { limit: 8 } })
  } catch (e) {}
}

async function loadAds() {
  try {
    const ads = await request.get('/ad/active')
    appStore.setAds(ads)
  } catch (e) {}
}

onMounted(() => {
  loadCategories()
  loadHotSoftware()
  loadAds()
})
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sidebar-section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 16px;
  backdrop-filter: blur(5px);
}

.sidebar-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 14px;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 13px;
  transition: all 0.2s;
  text-decoration: none;
}

.category-item:hover {
  background: rgba(0, 200, 255, 0.1);
  color: var(--accent-primary);
}

.category-item.router-link-active {
  background: rgba(0, 200, 255, 0.15);
  color: var(--accent-primary);
}

.cat-icon {
  font-size: 16px;
  width: 20px;
  text-align: center;
}

.rank-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rank-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 0.2s;
}

.rank-item:hover {
  background: rgba(0, 200, 255, 0.1);
}

.rank-num {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

.rank-num.top {
  background: var(--accent-gradient);
  color: #fff;
}

.rank-name {
  font-size: 13px;
  color: var(--text-secondary);
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
