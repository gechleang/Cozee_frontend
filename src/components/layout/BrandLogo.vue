<script setup lang="ts">
import brandLogo from '@/assets/logo-transparent.png'

withDefaults(
  defineProps<{
    compact?: boolean
    subtitle?: boolean
    textSize?: 'sm' | 'md'
  }>(),
  {
    compact: false,
    subtitle: true,
    textSize: 'md',
  },
)
</script>

<template>
  <div class="flex items-center">
    <img
      :src="brandLogo"
      alt="Cozee Care logo"
      class="w-auto object-contain"
      :class="compact ? 'h-10 sm:h-12' : 'h-12 sm:h-16 lg:h-20'"
    />
  </div>
</template>
