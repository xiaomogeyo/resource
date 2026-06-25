<template>
  <div class="home-page">
    <AdSlot position="top_banner" :show-placeholder="true" />
    
    <section class="section">
      <h2 class="section-title">精选推荐</h2>
      <div class="software-grid">
        <SoftwareCard
          v-for="item in featuredSoftware"
          :key="item.id"
          :software="item"
        />
      </div>
    </section>
    
    <section class="section">
      <h2 class="section-title">最新更新</h2>
      <div class="software-grid">
        <SoftwareCard
          v-for="item in newestSoftware"
          :key="item.id"
          :software="item"
        />
      </div>
    </section>
    
    <section class="section">
      <h2 class="section-title">热门下载</h2>
      <div class="software-grid">
        <SoftwareCard
          v-for="item in hotSoftware"
          :key="item.id"
          :software="item"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'
import SoftwareCard from '@/components/SoftwareCard.vue'
import AdSlot from '@/components/AdSlot.vue'

const featuredSoftware = ref([])
const newestSoftware = ref([])
const hotSoftware = ref([])

async function loadData() {
  try {
    const [featured, newest, hot] = await Promise.all([
      request.get('/software/featured', { params: { limit: 6 } }),
      request.get('/software/newest', { params: { limit: 6 } }),
      request.get('/software/hot', { params: { limit: 6 } })
    ])
    featuredSoftware.value = featured
    newestSoftware.value = newest
    hotSoftware.value = hot
  } catch (e) {}
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 20px;
  backdrop-filter: blur(10px);
}

.software-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
</style>
