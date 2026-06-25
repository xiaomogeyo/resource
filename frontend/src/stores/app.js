import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const ads = ref({})
  
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }
  
  function setAds(adList) {
    const adMap = {}
    if (Array.isArray(adList)) {
      adList.forEach(ad => {
        adMap[ad.position] = ad
      })
    }
    ads.value = adMap
  }
  
  return {
    sidebarCollapsed,
    ads,
    toggleSidebar,
    setAds
  }
})
