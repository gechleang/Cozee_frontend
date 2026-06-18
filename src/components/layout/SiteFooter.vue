<script setup lang="ts">
import { Heart, Phone } from '@lucide/vue'
import { contactDetails } from '@/data/content'
import BrandLogo from '@/components/layout/BrandLogo.vue'
</script>

<template>
  <footer class="mt-8 bg-primary/95 text-white sm:mt-16">
    <div class="container-shell flex flex-col items-center gap-3 py-5 text-center text-sm sm:flex-row sm:justify-between sm:gap-4 sm:py-6 sm:text-left">
      <div class="flex items-center gap-2.5">
        <span class="grid h-9 w-9 place-content-center rounded-full bg-white/25">
          <Phone class="h-4 w-4" />
        </span>
        <span class="font-medium text-white/95">{{ contactDetails.phone }}</span>
      </div>

      <div class="hidden sm:block">
        <BrandLogo compact text-size="sm" />
      </div>
      <p class="sm:hidden font-medium tracking-wide text-white/95">Cozee Care Confinement Centre</p>

      <a :href="contactDetails.social.facebook" target="_blank" rel="noreferrer" class="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-white transition hover:bg-white/30">
        <Heart class="h-4 w-4" />
        <span>Follow Us</span>
      </a>
    </div>
    <div class="border-t border-white/20 px-4 py-3 text-center text-xs leading-relaxed text-white/90">
      © {{ new Date().getFullYear() }} Cozee Care. Warm care for every new mother.
    </div>
  </footer>
</template>
