<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SiteNavbar from '@/components/layout/SiteNavbar.vue'

const route = useRoute()
const showSiteChrome = computed(() => route.meta.layout !== 'dashboard')
</script>

<template>
  <div class="min-h-screen bg-canvas text-rose-950">
    <SiteNavbar v-if="showSiteChrome" />
    <RouterView />
    <SiteFooter v-if="showSiteChrome" />
  </div>
</template>
