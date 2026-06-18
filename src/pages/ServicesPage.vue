<script setup lang="ts">
import Card from '@/components/ui/Card.vue'
import { services } from '@/data/content'

const categories = ['Postpartum Recovery', 'Baby Care Support', 'Lactation Consultation', 'Nutrition Planning', 'Wellness Massage']
</script>

<template>
  <main class="container-shell space-y-10 py-14">
    <header class="text-center">
      <h1 class="text-4xl">Wellness Services</h1>
      <p class="mt-3 text-sm text-rose-700">Integrated healthcare and lifestyle support for mothers and newborns.</p>
    </header>

    <section v-for="category in categories" :key="category" class="space-y-4">
      <h2 class="text-2xl">{{ category }}</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <Card v-for="service in services.filter((item) => item.category === category)" :key="service.title">
          <h3 class="text-xl">{{ service.title }}</h3>
          <p class="mt-2 text-sm text-rose-700">{{ service.description }}</p>
        </Card>
      </div>
    </section>
  </main>
</template>
