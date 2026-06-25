<template>
  <div class="software-list">
    <div class="page-header">
      <h2 class="page-title">软件管理</h2>
      <el-button type="primary" @click="$router.push('/admin/software/new')">
        <el-icon><Plus /></el-icon>
        新增软件
      </el-button>
    </div>
    
    <div class="filter-bar card">
      <el-input
        v-model="keyword"
        placeholder="搜索软件名称"
        clearable
        style="width: 240px"
        @keyup.enter="loadSoftware"
      >
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
      <el-select v-model="statusFilter" placeholder="状态" style="width: 120px" @change="loadSoftware">
        <el-option label="全部" value="" />
        <el-option label="上架" :value="1" />
        <el-option label="下架" :value="0" />
      </el-select>
      <el-select v-model="categoryFilter" placeholder="分类" style="width: 140px" @change="loadSoftware">
        <el-option label="全部分类" value="" />
        <el-option
          v-for="cat in categories"
          :key="cat.id"
          :label="cat.name"
          :value="cat.id"
        />
      </el-select>
      <el-button type="primary" @click="loadSoftware">搜索</el-button>
    </div>
    
    <div class="table-card card">
      <el-table :data="softwareList" border stripe style="width: 100%">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="name" label="软件名称" min-width="180" />
        <el-table-column prop="category.name" label="分类" width="100" />
        <el-table-column prop="version" label="版本" width="100" />
        <el-table-column prop="size" label="大小" width="100" />
        <el-table-column prop="download_count" label="下载量" width="100" />
        <el-table-column prop="view_count" label="浏览量" width="100" />
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="editSoftware(row)">编辑</el-button>
            <el-button type="warning" link size="small" @click="toggleStatus(row)">
              {{ row.status === 1 ? '下架' : '上架' }}
            </el-button>
            <el-button type="danger" link size="small" @click="deleteSoftware(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.page_size"
          :total="pagination.total"
          layout="total, prev, pager, next, sizes"
          :page-sizes="[10, 20, 50, 100]"
          background
          @size-change="loadSoftware"
          @current-change="loadSoftware"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/utils/request'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search } from '@element-plus/icons-vue'

const router = useRouter()
const softwareList = ref([])
const categories = ref([])
const keyword = ref('')
const statusFilter = ref('')
const categoryFilter = ref('')
const pagination = ref({
  page: 1,
  page_size: 20,
  total: 0
})

async function loadSoftware() {
  try {
    const res = await request.get('/software/list', {
      params: {
        keyword: keyword.value || undefined,
        status: statusFilter.value !== '' ? statusFilter.value : undefined,
        category_id: categoryFilter.value || undefined,
        page: pagination.value.page,
        page_size: pagination.value.page_size
      }
    })
    softwareList.value = res.list
    pagination.value.total = res.total
  } catch (e) {}
}

async function loadCategories() {
  try {
    categories.value = await request.get('/category/list')
  } catch (e) {}
}

function editSoftware(row) {
  router.push(`/admin/software/${row.id}/edit`)
}

async function toggleStatus(row) {
  try {
    await request.put(`/software/${row.id}`, {
      status: row.status === 1 ? 0 : 1
    })
    ElMessage.success('操作成功')
    loadSoftware()
  } catch (e) {}
}

async function deleteSoftware(row) {
  try {
    await ElMessageBox.confirm(`确定要删除「${row.name}」吗？`, '提示', {
      type: 'warning'
    })
    await request.delete(`/software/${row.id}`)
    ElMessage.success('删除成功')
    loadSoftware()
  } catch (e) {}
}

onMounted(() => {
  loadSoftware()
  loadCategories()
})
</script>

<style scoped>
.software-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
}

.filter-bar {
  display: flex;
  gap: 12px;
  padding: 16px;
  align-items: center;
  backdrop-filter: blur(10px);
}

.table-card {
  padding: 16px;
  backdrop-filter: blur(10px);
}

:deep(.el-table) {
  --el-table-bg-color: transparent;
  --el-table-tr-bg-color: transparent;
  --el-table-header-bg-color: rgba(0, 0, 0, 0.2);
  --el-table-border-color: rgba(0, 200, 255, 0.15);
  --el-table-text-color: var(--text-secondary);
  --el-table-header-text-color: var(--text-primary);
}

:deep(.el-table--striped .el-table__body tr.el-table__row--striped td) {
  background: rgba(0, 0, 0, 0.1);
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
