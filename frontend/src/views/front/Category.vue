<template>
  <div class="category-page">
    <div class="page-header">
      <h1 class="page-title">{{ categoryName || '软件分类' }}</h1>
      <p class="page-desc">共 {{ pagination.total }} 款软件</p>
    </div>
    
    <div class="filter-bar">
      <span class="filter-label">排序：</span>
      <el-radio-group v-model="sort" size="small" @change="loadSoftware">
        <el-radio-button value="create_time">最新</el-radio-button>
        <el-radio-button value="download_count">下载量</el-radio-button>
        <el-radio-button value="rating">评分</el-radio-button>
      </el-radio-group>
    </div>
    
    <div class="software-grid">
      <SoftwareCard
        v-for="item in softwareList"
        :key="item.id"
        :software="item"
      />
    </div>
    
    <div class="pagination">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.page_size"
        :total="pagination.total"
        layout="prev, pager, next"
        background
        @current-change="loadSoftware"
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
const softwareList = ref([])
const categoryName = ref('')
const sort = ref('create_time')
const pagination = ref({
  page: 1,
  page_size: 12,
  total: 0
})

async function loadSoftware() {
  try {
    const res = await request.get('/software/list', {
      params: {
        category_id: route.params.id,
        page: pagination.value.page,
        page_size: pagination.value.page_size,
        sort: sort.value,
        order: 'desc'
      }
    })
    softwareList.value = res.list
    pagination.value.total = res.total
    if (res.list.length > 0 && res.list[0].category) {
      categoryName.value = res.list[0].category.name
    }
  } catch (e) {}
}

watch(() => route.params.id, () => {
  pagination.value.page = 1
  loadSoftware()
})

onMounted(() => {
  loadSoftware()
})
</script>

<style scoped>
.category-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-header {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 24px;
  backdrop-filter: blur(10px);
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
}

.page-desc {
  font-size: 13px;
  color: var(--text-muted);
}

.filter-bar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.filter-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.software-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}
</style>
