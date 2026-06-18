<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X } from '@lucide/vue'
import { navItems } from '@/data/content'
import Button from '@/components/ui/Button.vue'
import BrandLogo from '@/components/layout/BrandLogo.vue'

const route = useRoute()
const isOpen = ref(false)

function closeMenu() {
  isOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-rose-100/80 bg-[#fff9f7]/95 backdrop-blur-md">
    <div class="container-shell flex h-20 items-center justify-between">
      <RouterLink to="/" class="flex items-center gap-3" @click="closeMenu">
        <BrandLogo />
      </RouterLink>

      <nav class="hidden items-center gap-6 lg:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="text-sm font-medium text-[#8b6a70] transition hover:text-[#7f5860]"
          :class="route.path === item.to ? 'text-[#7f5860] underline decoration-accent decoration-2 underline-offset-8' : ''"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="hidden lg:block">
        <RouterLink to="/booking">
          <Button>Book Your Stay</Button>
        </RouterLink>
      </div>

      <button class="grid h-11 w-11 place-content-center rounded-full border border-rose-200 bg-white lg:hidden" @click="isOpen = !isOpen">
        <X v-if="isOpen" class="h-5 w-5" />
        <Menu v-else class="h-5 w-5" />
      </button>
    </div>

    <div v-if="isOpen" class="border-t border-rose-100 bg-[#fff9f7] px-4 pb-6 pt-3 lg:hidden">
      <div class="flex flex-col gap-3">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-xl px-3 py-2 text-sm font-medium text-rose-900 transition hover:bg-secondary"
          @click="closeMenu"
        >
          {{ item.label }}
        </RouterLink>
      </div>
    </div>
  </header>
</template>
