<template>
  <div class="software-edit">
    <div class="page-header">
      <h2 class="page-title">{{ isEdit ? '编辑软件' : '新增软件' }}</h2>
      <el-button @click="$router.back()">返回</el-button>
    </div>
    
    <div class="form-card card">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="软件名称" prop="name">
              <el-input v-model="form.name" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="URL标识" prop="slug">
              <el-input v-model="form.slug" placeholder="如：chrome-browser" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="软件分类" prop="category_id">
              <el-select v-model="form.category_id" style="width: 100%">
                <el-option
                  v-for="cat in categories"
                  :key="cat.id"
                  :label="cat.name"
                  :value="cat.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="版本号" prop="version">
              <el-input v-model="form.version" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="软件大小" prop="size">
              <el-input v-model="form.size" placeholder="如：80MB" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="下载地址" prop="download_url">
              <el-input v-model="form.download_url" placeholder="软件下载链接" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="软件简介" prop="description">
              <el-input v-model="form.description" type="textarea" :rows="4" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="功能特点">
              <div class="features-editor">
                <el-tag
                  v-for="(f, i) in form.features"
                  :key="i"
                  closable
                  @close="removeFeature(i)"
                  style="margin-right: 8px; margin-bottom: 8px"
                >
                  {{ f }}
                </el-tag>
                <el-input
                  v-model="newFeature"
                  placeholder="添加功能特点，回车添加"
                  style="width: 200px"
                  size="small"
                  @keyup.enter="addFeature"
                />
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="form.status">
                <el-radio :value="1">上架</el-radio>
                <el-radio :value="0">下架</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="是否精选" prop="is_featured">
              <el-switch v-model="form.is_featured" />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-divider content-position="left">SEO 设置</el-divider>
        
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="SEO标题">
              <el-input v-model="form.seo_title" placeholder="留空则自动生成" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="SEO关键词">
              <el-input v-model="form.seo_keywords" placeholder="多个关键词用逗号分隔" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="SEO描述">
              <el-input v-model="form.seo_description" type="textarea" :rows="2" />
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="loading">
            {{ isEdit ? '保存修改' : '创建软件' }}
          </el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import request from '@/utils/request'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const formRef = ref(null)
const loading = ref(false)
const categories = ref([])
const newFeature = ref('')

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  slug: '',
  category_id: null,
  version: '',
  size: '',
  download_url: '',
  description: '',
  features: [],
  screenshots: [],
  status: 1,
  is_featured: 0,
  seo_title: '',
  seo_keywords: '',
  seo_description: ''
})

const rules = {
  name: [{ required: true, message: '请输入软件名称', trigger: 'blur' }],
  slug: [{ required: true, message: '请输入URL标识', trigger: 'blur' }],
  category_id: [{ required: true, message: '请选择分类', trigger: 'change' }]
}

async function loadCategories() {
  try {
    categories.value = await request.get('/category/list')
  } catch (e) {}
}

async function loadSoftware() {
  if (!isEdit.value) return
  
  try {
    const data = await request.get(`/software/${route.params.id}`)
    Object.assign(form, data)
    if (!form.features) form.features = []
    if (!form.screenshots) form.screenshots = []
  } catch (e) {}
}

function addFeature() {
  if (newFeature.value.trim()) {
    form.features.push(newFeature.value.trim())
    newFeature.value = ''
  }
}

function removeFeature(index) {
  form.features.splice(index, 1)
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
      await request.put(`/software/${route.params.id}`, form)
      ElMessage.success('修改成功')
    } else {
      await request.post('/software', form)
      ElMessage.success('创建成功')
    }
    router.push('/admin/software')
  } catch (e) {}
  finally {
    loading.value = false
  }
}

onMounted(() => {
  loadCategories()
  loadSoftware()
})
</script>

<style scoped>
.software-edit {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 960px;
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

.form-card {
  padding: 30px;
  backdrop-filter: blur(10px);
}

.features-editor {
  width: 100%;
  padding: 8px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  min-height: 40px;
}

:deep(.el-form-item__label) {
  color: var(--text-secondary);
}

:deep(.el-input__wrapper),
:deep(.el-textarea__inner) {
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid var(--border-color);
  box-shadow: none;
  color: var(--text-primary);
}

:deep(.el-select .el-input__wrapper) {
  box-shadow: none;
}
</style>
