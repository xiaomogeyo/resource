<template>
  <div class="submit-page">
    <div class="submit-header">
      <h1 class="page-title gradient-text">用户投稿</h1>
      <p class="page-desc">分享你发现的优质软件，审核通过可获得积分奖励</p>
    </div>
    
    <div class="submit-form card">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="软件名称" prop="software_name">
          <el-input v-model="form.software_name" placeholder="请输入软件名称" />
        </el-form-item>
        <el-form-item label="版本号" prop="version">
          <el-input v-model="form.version" placeholder="请输入版本号" />
        </el-form-item>
        <el-form-item label="软件分类" prop="category_id">
          <el-select v-model="form.category_id" placeholder="请选择分类" style="width: 100%">
            <el-option
              v-for="cat in categories"
              :key="cat.id"
              :label="cat.name"
              :value="cat.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="下载地址" prop="download_url">
          <el-input v-model="form.download_url" placeholder="请输入下载链接" />
        </el-form-item>
        <el-form-item label="软件描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="5"
            placeholder="请简要描述软件功能特点"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="loading">
            提交投稿
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/utils/request'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)
const categories = ref([])

const form = reactive({
  software_name: '',
  version: '',
  category_id: null,
  download_url: '',
  description: ''
})

const rules = {
  software_name: [{ required: true, message: '请输入软件名称', trigger: 'blur' }],
  description: [{ required: true, message: '请输入软件描述', trigger: 'blur' }]
}

async function loadCategories() {
  try {
    categories.value = await request.get('/category/list')
  } catch (e) {}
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
    await request.post('/submission', form)
    ElMessage.success('投稿成功，等待审核')
    router.push('/user/profile')
  } catch (e) {}
  finally {
    loading.value = false
  }
}

onMounted(() => {
  loadCategories()
})
</script>

<style scoped>
.submit-page {
  max-width: 700px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.submit-header {
  text-align: center;
  padding: 20px 0;
}

.page-title {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 8px;
}

.gradient-text {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-desc {
  font-size: 14px;
  color: var(--text-muted);
}

.submit-form {
  padding: 30px;
  backdrop-filter: blur(10px);
}
</style>
