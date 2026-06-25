<template>
  <div class="submissions-page">
    <div class="page-header">
      <h2 class="page-title">投稿审核</h2>
      <el-badge :value="pendingCount" class="pending-badge">
        <span style="color: var(--text-secondary)">待审核</span>
      </el-badge>
    </div>
    
    <div class="filter-bar card">
      <el-radio-group v-model="statusFilter" @change="loadSubmissions">
        <el-radio-button value="">全部</el-radio-button>
        <el-radio-button :value="0">待审核</el-radio-button>
        <el-radio-button :value="1">已通过</el-radio-button>
        <el-radio-button :value="2">已拒绝</el-radio-button>
      </el-radio-group>
    </div>
    
    <div class="table-card card">
      <el-table :data="submissions" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="software_name" label="软件名称" min-width="180" />
        <el-table-column prop="version" label="版本" width="120" />
        <el-table-column prop="user.username" label="投稿用户" width="120" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">
              {{ statusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="create_time" label="提交时间" width="180" />
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="viewDetail(row)">查看</el-button>
            <el-button
              v-if="row.status === 0"
              type="success"
              link
              size="small"
              @click="review(row, 1)"
            >
              通过
            </el-button>
            <el-button
              v-if="row.status === 0"
              type="danger"
              link
              size="small"
              @click="review(row, 2)"
            >
              拒绝
            </el-button>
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
          @current-change="loadSubmissions"
        />
      </div>
    </div>
    
    <el-dialog v-model="showDetail" title="投稿详情" width="600px">
      <div v-if="currentSubmission" class="detail-content">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="软件名称">{{ currentSubmission.software_name }}</el-descriptions-item>
          <el-descriptions-item label="版本">{{ currentSubmission.version }}</el-descriptions-item>
          <el-descriptions-item label="投稿用户">{{ currentSubmission.user?.username }}</el-descriptions-item>
          <el-descriptions-item label="提交时间">{{ currentSubmission.create_time }}</el-descriptions-item>
          <el-descriptions-item label="下载地址" :span="2">
            <a :href="currentSubmission.download_url" target="_blank">{{ currentSubmission.download_url }}</a>
          </el-descriptions-item>
          <el-descriptions-item label="软件描述" :span="2">
            {{ currentSubmission.description }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer v-if="currentSubmission?.status === 0">
        <el-button type="success" @click="review(currentSubmission, 1)">通过</el-button>
        <el-button type="danger" @click="review(currentSubmission, 2)">拒绝</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'
import { ElMessage, ElMessageBox } from 'element-plus'

const submissions = ref([])
const statusFilter = ref('')
const pagination = ref({
  page: 1,
  page_size: 20,
  total: 0
})
const pendingCount = ref(0)
const showDetail = ref(false)
const currentSubmission = ref(null)

async function loadSubmissions() {
  try {
    const res = await request.get('/admin/submissions', {
      params: {
        status: statusFilter.value !== '' ? statusFilter.value : undefined,
        page: pagination.value.page,
        page_size: pagination.value.page_size
      }
    })
    submissions.value = res.list
    pagination.value.total = res.total
  } catch (e) {}
}

async function loadPendingCount() {
  try {
    const res = await request.get('/admin/submissions', {
      params: { status: 0, page_size: 1 }
    })
    pendingCount.value = res.total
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

function viewDetail(row) {
  currentSubmission.value = row
  showDetail.value = true
}

async function review(row, status) {
  const action = status === 1 ? '通过' : '拒绝'
  try {
    await ElMessageBox.confirm(`确定要${action}该投稿吗？`, '提示', {
      type: status === 1 ? 'success' : 'warning'
    })
    
    let remark = ''
    if (status === 2) {
      const { value } = await ElMessageBox.prompt('请输入拒绝原因', '拒绝投稿', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPlaceholder: '请输入拒绝原因'
      })
      remark = value
    }
    
    await request.put(`/admin/submissions/${row.id}/review`, {
      status,
      review_remark: remark
    })
    
    ElMessage.success(`已${action}`)
    showDetail.value = false
    loadSubmissions()
    loadPendingCount()
  } catch (e) {}
}

onMounted(() => {
  loadSubmissions()
  loadPendingCount()
})
</script>

<style scoped>
.submissions-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header {
  display: flex;
  align-items: center;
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

.detail-content {
  margin-top: 10px;
}
</style>
