<script setup lang="ts">
import { cn } from '@/lib/utils'

defineProps<{ class?: string }>()
</script>

<template>
  <article :class="cn('rounded-3xl border border-rose-100 bg-white/95 p-6 shadow-soft backdrop-blur-sm', $props.class)">
    <slot />
  </article>
</template>
