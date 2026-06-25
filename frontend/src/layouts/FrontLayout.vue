<template>
  <div class="front-layout">
    <div class="particles-bg"></div>
    <FrontHeader />
    <main class="main-content">
      <div class="container">
        <div class="main-layout" v-if="showSidebar">
          <FrontSidebar class="sidebar" />
          <div class="content">
            <router-view />
          </div>
        </div>
        <router-view v-else />
      </div>
    </main>
    <FrontFooter />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import FrontHeader from '@/components/FrontHeader.vue'
import FrontSidebar from '@/components/FrontSidebar.vue'
import FrontFooter from '@/components/FrontFooter.vue'

const route = useRoute()

const showSidebar = computed(() => {
  const noSidebarRoutes = ['SoftwareDetail', 'Login', 'Register', 'NotFound', 'Profile', 'Submit']
  return !noSidebarRoutes.includes(route.name)
})
</script>

<style scoped>
.front-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.main-content {
  flex: 1;
  padding: 20px 0;
  position: relative;
  z-index: 1;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
}

.main-layout {
  display: flex;
  gap: 20px;
}

.sidebar {
  width: 220px;
  flex-shrink: 0;
}

.content {
  flex: 1;
  min-width: 0;
}
</style>
