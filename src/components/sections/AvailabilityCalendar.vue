<script setup lang="ts">
import Card from '@/components/ui/Card.vue'

const statuses = ['Available', 'Reserved', 'Fully Booked'] as const
const days = Array.from({ length: 30 }, (_, index) => {
  const value = index + 1
  let status: (typeof statuses)[number] = 'Available'
  if (value % 7 === 0) status = 'Fully Booked'
  else if (value % 3 === 0) status = 'Reserved'
  return { day: value, status }
})

function statusClass(status: (typeof statuses)[number]) {
  if (status === 'Available') return 'bg-emerald-100 text-emerald-700'
  if (status === 'Reserved') return 'bg-amber-100 text-amber-700'
  return 'bg-rose-100 text-rose-700'
}
</script>

<template>
  <Card>
    <div class="mb-5 flex items-center justify-between">
      <h3 class="text-2xl">Availability Calendar</h3>
      <span class="text-sm text-rose-600">September 2026</span>
    </div>

    <div class="mb-5 flex flex-wrap gap-2 text-xs">
      <span class="rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-700">Available</span>
      <span class="rounded-full bg-amber-100 px-3 py-1 font-medium text-amber-700">Reserved</span>
      <span class="rounded-full bg-rose-100 px-3 py-1 font-medium text-rose-700">Fully Booked</span>
    </div>

    <div class="grid grid-cols-7 gap-2 text-center text-xs sm:text-sm">
      <div v-for="day in days" :key="day.day" class="rounded-xl px-2 py-3 font-medium" :class="statusClass(day.status)">
        <p>{{ day.day }}</p>
      </div>
    </div>
  </Card>
</template>
