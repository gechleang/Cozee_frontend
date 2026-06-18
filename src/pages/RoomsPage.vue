<script setup lang="ts">
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'
import { rooms } from '@/data/content'

function tone(status: string) {
  if (status === 'Available') return 'success'
  if (status === 'Reserved') return 'warning'
  return 'danger'
}
</script>

<template>
  <main class="container-shell py-14">
    <header class="mb-8 text-center">
      <h1 class="text-4xl">Rooms</h1>
      <p class="mt-3 text-sm text-rose-700">Luxury room categories crafted for comfort, care, and recovery.</p>
    </header>

    <div class="grid gap-6 lg:grid-cols-3">
      <Card v-for="room in rooms" :key="room.id" class="overflow-hidden p-0">
        <img :src="room.image" :alt="room.name" class="h-48 w-full object-cover" />
        <div class="space-y-3 p-6">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl">{{ room.name }}</h2>
            <Badge :tone="tone(room.status)">{{ room.status }}</Badge>
          </div>
          <p class="font-medium text-rose-900">{{ room.price }}</p>
          <ul class="space-y-2 text-sm text-rose-700">
            <li v-for="facility in room.facilities" :key="facility">• {{ facility }}</li>
          </ul>
        </div>
      </Card>
    </div>
  </main>
</template>
