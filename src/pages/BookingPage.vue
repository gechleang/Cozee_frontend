<script setup lang="ts">
import BookingWizard from '@/components/booking/BookingWizard.vue'
import AvailabilityCalendar from '@/components/sections/AvailabilityCalendar.vue'
</script>

<template>
  <main class="container-shell space-y-8 py-14">
    <header class="text-center">
      <h1 class="text-4xl">Book Your Recovery Stay</h1>
      <p class="mt-3 text-sm text-rose-700">Complete the guided booking flow in a few calm steps.</p>
    </header>

    <div class="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <BookingWizard />
      <AvailabilityCalendar />
    </div>
  </main>
</template>
