<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">Soft<span class="logo-accent">Hub</span></div>
          <p class="footer-desc">精选优质软件资源，安全无毒，极速下载</p>
        </div>
        <div class="footer-section">
          <h4>快速链接</h4>
          <div class="footer-links">
            <router-link to="/">首页</router-link>
            <router-link to="/rank">排行榜</router-link>
            <router-link to="/submit">我要投稿</router-link>
          </div>
        </div>
        <div class="footer-section">
          <h4>帮助中心</h4>
          <div class="footer-links">
            <a href="#">常见问题</a>
            <a href="#">下载说明</a>
            <a href="#">联系我们</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 SoftHub 软件资源站. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.footer {
  background: rgba(10, 10, 26, 0.95);
  border-top: 1px solid rgba(0, 200, 255, 0.15);
  padding: 40px 0 20px;
  position: relative;
  z-index: 1;
  margin-top: 40px;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
  display: flex;
  gap: 60px;
  padding-bottom: 30px;
  border-bottom: 1px solid rgba(0, 200, 255, 0.1);
}

.footer-section {
  flex: 1;
}

.footer-logo {
  font-size: 20px;
  font-weight: 700;
  color: var(--accent-primary);
  margin-bottom: 12px;
}

.logo-accent {
  color: var(--accent-secondary);
}

.footer-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.6;
}

.footer-section h4 {
  font-size: 15px;
  color: var(--text-primary);
  margin-bottom: 14px;
  font-weight: 600;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-links a {
  color: var(--text-muted);
  font-size: 13px;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: var(--accent-primary);
}

.footer-bottom {
  padding-top: 20px;
  text-align: center;
  color: var(--text-muted);
  font-size: 12px;
}
</style>
