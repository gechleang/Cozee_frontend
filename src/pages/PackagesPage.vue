<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import { packageTiers } from '@/data/content'
</script>

<template>
  <main class="container-shell py-14">
    <header class="mb-8 text-center">
      <h1 class="text-4xl">Confinement Packages</h1>
      <p class="mt-3 text-sm text-rose-700">Choose the care journey that fits your postpartum recovery pace.</p>
    </header>

    <div class="grid gap-6 lg:grid-cols-3">
      <Card v-for="item in packageTiers" :key="item.id" class="flex flex-col">
        <h2 class="text-2xl">{{ item.name }}</h2>
        <p class="mt-2 text-sm text-rose-700">{{ item.duration }}</p>
        <p class="mt-2 font-heading text-3xl">{{ item.price }}</p>
        <p class="mt-2 text-sm text-rose-700">Room Type: {{ item.roomType }}</p>

        <ul class="mt-4 space-y-2 text-sm text-rose-800">
          <li v-for="service in item.services" :key="service">• {{ service }}</li>
        </ul>

        <RouterLink to="/booking" class="mt-6">
          <Button class="w-full">Book Now</Button>
        </RouterLink>
      </Card>
    </div>
  </main>
</template>
