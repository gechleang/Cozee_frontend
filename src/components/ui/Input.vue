<script setup lang="ts">
import { cn } from '@/lib/utils'

defineProps<{
  modelValue: string
  placeholder?: string
  type?: string
  class?: string
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
}>()
</script>

<template>
  <input
    :value="modelValue"
    :type="type || 'text'"
    :placeholder="placeholder"
    :class="
      cn(
        'h-11 w-full rounded-2xl border border-rose-200 bg-white px-4 text-sm text-rose-900 shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20',
        $props.class,
      )
    "
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
