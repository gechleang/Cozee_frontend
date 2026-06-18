<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ value: number }>()

const normalized = computed(() => Math.max(0, Math.min(100, props.value)))
</script>

<template>
  <div class="h-3 w-full overflow-hidden rounded-full bg-rose-100">
    <div class="h-full rounded-full bg-accent transition-all duration-300" :style="{ width: `${normalized}%` }" />
  </div>
</template>
