<template>
  <div class="search-page">
    <div class="search-header card">
      <h1 class="page-title">搜索结果</h1>
      <p class="page-desc" v-if="keyword">
        关键词 "<span class="keyword">{{ keyword }}</span>" 共找到 {{ pagination.total }} 条结果
      </p>
    </div>
    
    <div class="software-grid" v-if="softwareList.length">
      <SoftwareCard
        v-for="item in softwareList"
        :key="item.id"
        :software="item"
      />
    </div>
    
    <div class="empty card" v-else>
      <el-empty description="没有找到相关软件" />
    </div>
    
    <div class="pagination" v-if="pagination.total > 0">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.page_size"
        :total="pagination.total"
        layout="prev, pager, next"
        background
        @current-change="loadSearch"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import request from '@/utils/request'
import SoftwareCard from '@/components/SoftwareCard.vue'

const route = useRoute()
const keyword = ref('')
const softwareList = ref([])
const pagination = ref({
  page: 1,
  page_size: 12,
  total: 0
})

async function loadSearch() {
  const q = route.query.q
  if (!q) return
  
  keyword.value = q
  try {
    const res = await request.get('/software/list', {
      params: {
        keyword: q,
        page: pagination.value.page,
        page_size: pagination.value.page_size
      }
    })
    softwareList.value = res.list
    pagination.value.total = res.total
  } catch (e) {}
}

watch(() => route.query, () => {
  pagination.value.page = 1
  loadSearch()
})

onMounted(() => {
  loadSearch()
})
</script>

<style scoped>
.search-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.search-header {
  padding: 24px;
  backdrop-filter: blur(10px);
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--accent-primary);
  margin-bottom: 8px;
}

.page-desc {
  font-size: 13px;
  color: var(--text-muted);
}

.keyword {
  color: var(--accent-primary);
  font-weight: 500;
}

.software-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.empty {
  padding: 60px 0;
  backdrop-filter: blur(10px);
}

.pagination {
  display: flex;
  justify-content: center;
}
</style>
