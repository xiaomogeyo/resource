<template>
  <div class="not-found">
    <div class="particles-bg"></div>
    <div class="content">
      <h1 class="code gradient-text">404</h1>
      <p class="title">页面未找到</p>
      <p class="desc">抱歉，您访问的页面不存在</p>
      <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.content {
  text-align: center;
  position: relative;
  z-index: 1;
}

.code {
  font-size: 120px;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 20px;
}

.gradient-text {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.title {
  font-size: 24px;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.desc {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 30px;
}
</style>
