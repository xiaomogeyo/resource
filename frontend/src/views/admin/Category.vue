<template>
  <div class="category-page">
    <div class="page-header">
      <h2 class="page-title">分类管理</h2>
      <el-button type="primary" @click="showDialog = true">
        <el-icon><Plus /></el-icon>
        新增分类
      </el-button>
    </div>
    
    <div class="table-card card">
      <el-table :data="categories" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="分类名称" />
        <el-table-column prop="slug" label="URL标识" />
        <el-table-column prop="sort" label="排序" width="100" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="editCategory(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="deleteCategory(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <el-dialog v-model="showDialog" :title="isEdit ? '编辑分类' : '新增分类'" width="500px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="URL标识" prop="slug">
          <el-input v-model="form.slug" placeholder="如：system-tools" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="0" />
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

const categories = ref([])
const showDialog = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const loading = ref(false)
const formRef = ref(null)

const form = reactive({
  name: '',
  slug: '',
  sort: 0,
  status: 1
})

const rules = {
  name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
  slug: [{ required: true, message: '请输入URL标识', trigger: 'blur' }]
}

async function loadCategories() {
  try {
    categories.value = await request.get('/category/list')
  } catch (e) {}
}

function editCategory(row) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(form, row)
  showDialog.value = true
}

async function deleteCategory(row) {
  try {
    await ElMessageBox.confirm(`确定要删除「${row.name}」吗？`, '提示', { type: 'warning' })
    await request.delete(`/category/${row.id}`)
    ElMessage.success('删除成功')
    loadCategories()
  } catch (e) {}
}

function resetForm() {
  form.name = ''
  form.slug = ''
  form.sort = 0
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
      await request.put(`/category/${editingId.value}`, form)
      ElMessage.success('修改成功')
    } else {
      await request.post('/category', form)
      ElMessage.success('创建成功')
    }
    showDialog.value = false
    loadCategories()
  } catch (e) {}
  finally {
    loading.value = false
    resetForm()
  }
}

onMounted(() => {
  loadCategories()
})
</script>

<style scoped>
.category-page {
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
