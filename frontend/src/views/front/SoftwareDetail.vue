<template>
  <div class="detail-page" v-if="software">
    <div class="container">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: `/category/${software.category_id}` }">
            {{ software.category?.name }}
          </el-breadcrumb-item>
          <el-breadcrumb-item>{{ software.name }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      
      <AdSlot position="detail_top" :show-placeholder="true" />
      
      <div class="detail-header card">
        <div class="software-icon">
          <el-icon><Monitor /></el-icon>
        </div>
        <div class="software-info">
          <h1 class="software-name">{{ software.name }} {{ software.version }}</h1>
          <div class="software-meta">
            <span>版本：{{ software.version }}</span>
            <span class="divider">|</span>
            <span>大小：{{ software.size }}</span>
            <span class="divider">|</span>
            <span>下载：{{ formatCount(software.download_count) }}</span>
            <span class="divider">|</span>
            <span>浏览：{{ formatCount(software.view_count) }}</span>
            <span class="divider">|</span>
            <span>分类：{{ software.category?.name }}</span>
          </div>
          <div class="software-actions">
            <el-button type="primary" size="large" @click="handleDownload">
              <el-icon><Download /></el-icon>
              立即下载
            </el-button>
            <el-button size="large">
              <el-icon><Star /></el-icon>
              收藏
            </el-button>
            <div class="rating">
              <el-rate :model-value="parseFloat(software.rating)" :max="5" disabled />
              <span class="rating-text">{{ software.rating }} 分</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="detail-content card">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="软件介绍" name="description">
            <div class="tab-content">
              <p v-if="software.description">{{ software.description }}</p>
              <p v-else>暂无介绍</p>
              
              <h3 class="sub-title" v-if="software.features?.length">功能特点</h3>
              <ul class="feature-list" v-if="software.features?.length">
                <li v-for="(f, i) in software.features" :key="i">{{ f }}</li>
              </ul>
            </div>
          </el-tab-pane>
          <el-tab-pane label="截图预览" name="screenshots">
            <div class="tab-content screenshots" v-if="software.screenshots?.length">
              <div v-for="(img, i) in software.screenshots" :key="i" class="screenshot-item">
                <img :src="img" alt="截图" />
              </div>
            </div>
            <div class="empty" v-else>暂无截图</div>
          </el-tab-pane>
          <el-tab-pane label="用户评论" name="comments">
            <div class="tab-content comments">
              <div class="comment-form" v-if="userStore.isLoggedIn">
                <el-input
                  v-model="newComment"
                  type="textarea"
                  :rows="3"
                  placeholder="发表评论..."
                  maxlength="500"
                  show-word-limit
                />
                <div class="comment-actions">
                  <el-rate v-model="commentRating" :max="5" />
                  <el-button type="primary" @click="submitComment">发表评论</el-button>
                </div>
              </div>
              <div class="login-tip" v-else>
                请 <router-link to="/login">登录</router-link> 后发表评论
              </div>
              
              <div class="comment-list">
                <div v-for="c in comments" :key="c.id" class="comment-item">
                  <el-avatar :size="40">{{ c.user?.username?.[0]?.toUpperCase() }}</el-avatar>
                  <div class="comment-body">
                    <div class="comment-header">
                      <span class="comment-user">{{ c.user?.username }}</span>
                      <el-rate :model-value="c.rating" :max="5" disabled size="small" />
                      <span class="comment-time">{{ formatDate(c.create_time) }}</span>
                    </div>
                    <div class="comment-content">{{ c.content }}</div>
                  </div>
                </div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
      
      <section class="related-section card" v-if="relatedSoftware.length">
        <h2 class="section-title">相关推荐</h2>
        <div class="software-grid">
          <SoftwareCard
            v-for="item in relatedSoftware"
            :key="item.id"
            :software="item"
          />
        </div>
      </section>
      
      <AdSlot position="detail_bottom" :show-placeholder="true" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import request from '@/utils/request'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import SoftwareCard from '@/components/SoftwareCard.vue'
import AdSlot from '@/components/AdSlot.vue'
import { Monitor, Download, Star } from '@element-plus/icons-vue'

const route = useRoute()
const userStore = useUserStore()
const software = ref(null)
const activeTab = ref('description')
const relatedSoftware = ref([])
const comments = ref([])
const newComment = ref('')
const commentRating = ref(5)

async function loadSoftware() {
  try {
    software.value = await request.get(`/software/${route.params.id}`)
  } catch (e) {}
}

async function loadRelated() {
  try {
    relatedSoftware.value = await request.get(`/software/${route.params.id}/related`)
  } catch (e) {}
}

async function handleDownload() {
  if (software.value.download_url) {
    try {
      await request.post(`/software/${software.value.id}/download`)
      software.value.download_count++
    } catch (e) {}
    window.open(software.value.download_url, '_blank')
  } else {
    ElMessage.warning('暂无下载地址')
  }
}

async function submitComment() {
  if (!newComment.value.trim()) {
    ElMessage.warning('请输入评论内容')
    return
  }
  try {
    await request.post('/comment', {
      software_id: software.value.id,
      content: newComment.value,
      rating: commentRating.value
    })
    ElMessage.success('评论发表成功')
    newComment.value = ''
    loadComments()
  } catch (e) {}
}

async function loadComments() {
  try {
    const res = await request.get('/comment/list', {
      params: { software_id: route.params.id, page_size: 20 }
    })
    comments.value = res.list || []
  } catch (e) {}
}

function formatCount(num) {
  if (num >= 10000) return (num / 10000).toFixed(1) + '万'
  return num
}

function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString()
}

watch(() => route.params.id, () => {
  loadSoftware()
  loadRelated()
  loadComments()
  activeTab.value = 'description'
})

onMounted(() => {
  loadSoftware()
  loadRelated()
  loadComments()
})
</script>

<style scoped>
.detail-page {
  padding: 20px 0;
  position: relative;
  z-index: 1;
}

.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.breadcrumb {
  padding: 4px 0;
}

:deep(.el-breadcrumb__inner) {
  color: var(--text-muted);
}

.detail-header {
  display: flex;
  gap: 24px;
  padding: 24px;
}

.software-icon {
  width: 96px;
  height: 96px;
  background: linear-gradient(135deg, rgba(0, 200, 255, 0.3), rgba(120, 100, 255, 0.3));
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  color: var(--accent-primary);
  flex-shrink: 0;
  box-shadow: 0 0 30px rgba(0, 150, 255, 0.3);
}

.software-info {
  flex: 1;
}

.software-name {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.software-meta {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 20px;
}

.divider {
  margin: 0 8px;
  opacity: 0.5;
}

.software-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.rating-text {
  font-size: 14px;
  color: var(--accent-primary);
  font-weight: 600;
}

.detail-content {
  backdrop-filter: blur(10px);
}

:deep(.el-tabs__header) {
  margin: 0;
  padding: 0 20px;
  border-bottom: 1px solid var(--border-color);
}

:deep(.el-tabs__item) {
  color: var(--text-secondary);
}

:deep(.el-tabs__item.is-active) {
  color: var(--accent-primary);
}

:deep(.el-tabs__active-bar) {
  background-color: var(--accent-primary);
}

.tab-content {
  padding: 24px;
  line-height: 1.8;
  color: var(--text-secondary);
}

.sub-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 20px 0 12px;
}

.feature-list {
  list-style: none;
  padding: 0;
}

.feature-list li {
  padding: 6px 0 6px 20px;
  position: relative;
}

.feature-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--accent-primary);
  font-weight: bold;
}

.screenshots {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.screenshot-item {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.screenshot-item img {
  width: 100%;
  display: block;
}

.empty {
  padding: 40px;
  text-align: center;
  color: var(--text-muted);
}

.comment-form {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}

.comment-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
}

.login-tip {
  padding: 20px;
  text-align: center;
  color: var(--text-muted);
  font-size: 14px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 20px;
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.comment-item {
  display: flex;
  gap: 14px;
}

.comment-body {
  flex: 1;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.comment-user {
  font-size: 14px;
  font-weight: 500;
  color: var(--accent-primary);
}

.comment-time {
  font-size: 12px;
  color: var(--text-muted);
  margin-left: auto;
}

.comment-content {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.related-section {
  padding: 20px;
  backdrop-filter: blur(10px);
}

.software-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
</style>
