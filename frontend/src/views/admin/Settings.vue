<template>
  <div class="settings-page">
    <div class="page-header">
      <h2 class="page-title">系统设置</h2>
    </div>
    
    <div class="settings-card card">
      <h3 class="section-title">站点信息</h3>
      <el-form :model="form" label-width="120px">
        <el-form-item label="站点名称">
          <el-input v-model="form.siteName" style="width: 400px" />
        </el-form-item>
        <el-form-item label="站点描述">
          <el-input v-model="form.siteDesc" type="textarea" :rows="3" style="width: 500px" />
        </el-form-item>
        <el-form-item label="站点关键词">
          <el-input v-model="form.siteKeywords" style="width: 500px" placeholder="多个关键词用逗号分隔" />
        </el-form-item>
      </el-form>
    </div>
    
    <div class="settings-card card">
      <h3 class="section-title">SEO 设置</h3>
      <el-form label-width="120px">
        <el-form-item label="首页标题">
          <el-input v-model="form.seoTitle" style="width: 500px" />
        </el-form-item>
        <el-form-item label="首页描述">
          <el-input v-model="form.seoDescription" type="textarea" :rows="3" style="width: 500px" />
        </el-form-item>
      </el-form>
    </div>
    
    <div class="settings-card card">
      <h3 class="section-title">其他设置</h3>
      <el-form label-width="120px">
        <el-form-item label="注册开关">
          <el-switch v-model="form.allowRegister" />
        </el-form-item>
        <el-form-item label="评论审核">
          <el-switch v-model="form.commentReview" />
        </el-form-item>
        <el-form-item label="投稿积分">
          <el-input-number v-model="form.submitPoints" :min="0" />
        </el-form-item>
      </el-form>
    </div>
    
    <div class="actions">
      <el-button type="primary" @click="saveSettings">保存设置</el-button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  siteName: 'SoftHub 软件资源站',
  siteDesc: '精选优质软件资源，安全无毒，极速下载',
  siteKeywords: '软件下载,绿色软件,免费软件,软件资源',
  seoTitle: 'SoftHub - 软件资源下载站',
  seoDescription: 'SoftHub软件资源站，提供海量免费软件下载，绿色安全，高速下载。',
  allowRegister: true,
  commentReview: false,
  submitPoints: 20
})

function saveSettings() {
  ElMessage.info('设置功能开发中...')
}
</script>

<style scoped>
.settings-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
}

.settings-card {
  padding: 24px;
  backdrop-filter: blur(10px);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
}

.actions {
  display: flex;
  justify-content: flex-end;
  padding-top: 10px;
}
</style>
