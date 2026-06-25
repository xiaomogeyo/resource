<template>
  <div class="comments-page">
    <div class="page-header">
      <h2 class="page-title">评论管理</h2>
    </div>
    
    <div class="filter-bar card">
      <el-radio-group v-model="statusFilter" @change="loadComments">
        <el-radio-button value="">全部</el-radio-button>
        <el-radio-button :value="1">已显示</el-radio-button>
        <el-radio-button :value="0">已隐藏</el-radio-button>
      </el-radio-group>
    </div>
    
    <div class="table-card card">
      <el-table :data="comments" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="software.name" label="所属软件" min-width="150" />
        <el-table-column prop="user.username" label="评论用户" width="120" />
        <el-table-column prop="content" label="评论内容" min-width="300" show-overflow-tooltip />
        <el-table-column prop="rating" label="评分" width="100">
          <template #default="{ row }">
            <el-rate :model-value="row.rating" :max="5" disabled size="small" />
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '显示' : '隐藏' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="create_time" label="评论时间" width="180" />
        <el-table-column label="操作" width="180">
          <template #default="{ row }">
            <el-button
              :type="row.status === 1 ? 'warning' : 'success'"
              link
              size="small"
              @click="toggleStatus(row)"
            >
              {{ row.status === 1 ? '隐藏' : '显示' }}
            </el-button>
            <el-button type="danger" link size="small" @click="deleteComment(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.page_size"
          :total="pagination.total"
          layout="total, prev, pager, next"
          background
          @current-change="loadComments"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'
import { ElMessage, ElMessageBox } from 'element-plus'

const comments = ref([])
const statusFilter = ref('')
const pagination = ref({
  page: 1,
  page_size: 20,
  total: 0
})

async function loadComments() {
  try {
    const res = await request.get('/comment/list', {
      params: {
        status: statusFilter.value !== '' ? statusFilter.value : undefined,
        page: pagination.value.page,
        page_size: pagination.value.page_size
      }
    })
    comments.value = res.list
    pagination.value.total = res.total
  } catch (e) {}
}

async function toggleStatus(row) {
  try {
    await request.put(`/comment/${row.id}/status`, {
      status: row.status === 1 ? 0 : 1
    })
    ElMessage.success('操作成功')
    loadComments()
  } catch (e) {}
}

async function deleteComment(row) {
  try {
    await ElMessageBox.confirm('确定要删除这条评论吗？', '提示', { type: 'warning' })
    await request.delete(`/comment/${row.id}`)
    ElMessage.success('删除成功')
    loadComments()
  } catch (e) {}
}

onMounted(() => {
  loadComments()
})
</script>

<style scoped>
.comments-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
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
