<template>
  <div class="ads-page">
    <div class="page-header">
      <h2 class="page-title">广告管理</h2>
      <el-button type="primary" @click="showDialog = true">
        <el-icon><Plus /></el-icon>
        新增广告位
      </el-button>
    </div>
    
    <div class="table-card card">
      <el-table :data="ads" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="广告位名称" />
        <el-table-column prop="position" label="位置标识" width="160" />
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="editAd(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="deleteAd(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <el-dialog v-model="showDialog" :title="isEdit ? '编辑广告位' : '新增广告位'" width="600px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="广告位名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="位置标识" prop="position">
          <el-input v-model="form.position" placeholder="如：top_banner" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="0" />
        </el-form-item>
        <el-form-item label="广告代码" prop="ad_code">
          <el-input
            v-model="form.ad_code"
            type="textarea"
            :rows="6"
            placeholder="粘贴广告联盟代码，如 Google AdSense、百度联盟等"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">启用</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="loading">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import request from '@/utils/request'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const ads = ref([])
const showDialog = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const loading = ref(false)
const formRef = ref(null)

const form = reactive({
  name: '',
  position: '',
  sort: 0,
  ad_code: '',
  status: 1
})

const rules = {
  name: [{ required: true, message: '请输入广告位名称', trigger: 'blur' }],
  position: [{ required: true, message: '请输入位置标识', trigger: 'blur' }]
}

async function loadAds() {
  try {
    ads.value = await request.get('/ad/list')
  } catch (e) {}
}

function editAd(row) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, row)
  showDialog.value = true
}

async function deleteAd(row) {
  try {
    await ElMessageBox.confirm(`确定要删除「${row.name}」吗？`, '提示', { type: 'warning' })
    await request.delete(`/ad/${row.id}`)
    ElMessage.success('删除成功')
    loadAds()
  } catch (e) {}
}

function resetForm() {
  form.name = ''
  form.position = ''
  form.sort = 0
  form.ad_code = ''
  form.status = 1
}

async function handleSubmit() {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
  } catch (e) {
    return
  }
  
  loading.value = true
  try {
    if (isEdit.value) {
      await request.put(`/ad/${editingId.value}`, form)
      ElMessage.success('修改成功')
    } else {
      await request.post('/ad', form)
      ElMessage.success('创建成功')
    }
    showDialog.value = false
    loadAds()
  } catch (e) {}
  finally {
    loading.value = false
    resetForm()
  }
}

onMounted(() => {
  loadAds()
})
</script>

<style scoped>
.ads-page {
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
</style>
