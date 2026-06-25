<template>
  <div v-if="adContent" class="ad-slot" v-html="adContent"></div>
  <div v-else-if="showPlaceholder" class="ad-box">
    广告位 ({{ position }})
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const props = defineProps({
  position: {
    type: String,
    required: true
  },
  showPlaceholder: {
    type: Boolean,
    default: false
  }
})

const appStore = useAppStore()

const adContent = computed(() => {
  return appStore.ads[props.position]?.ad_code
})
</script>

<style scoped>
.ad-slot {
  margin: 16px 0;
}
</style>
