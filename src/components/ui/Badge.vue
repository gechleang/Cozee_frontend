<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    tone?: 'success' | 'warning' | 'danger' | 'neutral'
    class?: string
  }>(),
  { tone: 'neutral' },
)

const toneClass = computed(() => {
  if (props.tone === 'success') return 'bg-emerald-100 text-emerald-700'
  if (props.tone === 'warning') return 'bg-amber-100 text-amber-700'
  if (props.tone === 'danger') return 'bg-rose-100 text-rose-700'
  return 'bg-secondary text-rose-700'
})
</script>

<template>
  <span :class="cn('inline-flex rounded-full px-3 py-1 text-xs font-semibold', toneClass, $props.class)">
    <slot />
  </span>
</template>
