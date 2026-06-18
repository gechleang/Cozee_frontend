<script setup lang="ts">
import { computed } from 'vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import Progress from '@/components/ui/Progress.vue'
import { packageTiers, rooms } from '@/data/content'
import { useBookingStore } from '@/stores/booking'

const booking = useBookingStore()

const summaryLines = computed(() => [
  { label: 'Selected Package', value: booking.selectedPackage || 'Not selected' },
  { label: 'Selected Room', value: booking.selectedRoom || 'Not selected' },
  { label: 'Expected Delivery Date', value: booking.expectedDeliveryDate || 'Not selected' },
  { label: 'Mother Name', value: booking.motherInfo.fullName || 'Not provided' },
  { label: 'Hospital', value: booking.motherInfo.hospital || 'Not provided' },
])

const canProceed = computed(() => {
  if (booking.step === 1) return !!booking.selectedPackage
  if (booking.step === 2) return !!booking.selectedRoom
  if (booking.step === 3) return !!booking.expectedDeliveryDate
  if (booking.step === 4) {
    const m = booking.motherInfo
    return !!(m.fullName && m.email && m.phoneNumber && m.emergencyContact && m.hospital && m.expectedDueDate)
  }
  return true
})
</script>

<template>
  <Card class="space-y-6">
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-2xl">Booking Wizard</h2>
        <span class="text-sm text-rose-600">Step {{ booking.step }} / {{ booking.totalSteps }}</span>
      </div>
      <Progress :value="booking.progress" />
    </div>

    <section v-if="booking.step === 1" class="space-y-3">
      <h3 class="text-lg">Step 1: Select Package</h3>
      <div class="grid gap-3 md:grid-cols-3">
        <button
          v-for="item in packageTiers"
          :key="item.id"
          class="rounded-2xl border p-4 text-left transition"
          :class="booking.selectedPackage === item.name ? 'border-accent bg-secondary' : 'border-rose-100 bg-white hover:bg-secondary'"
          @click="booking.selectedPackage = item.name"
        >
          <p class="font-semibold">{{ item.name }}</p>
          <p class="text-sm text-rose-700">{{ item.duration }} · {{ item.price }}</p>
        </button>
      </div>
    </section>

    <section v-else-if="booking.step === 2" class="space-y-3">
      <h3 class="text-lg">Step 2: Select Room</h3>
      <div class="grid gap-3 md:grid-cols-3">
        <button
          v-for="room in rooms"
          :key="room.id"
          class="rounded-2xl border p-4 text-left transition"
          :class="booking.selectedRoom === room.name ? 'border-accent bg-secondary' : 'border-rose-100 bg-white hover:bg-secondary'"
          @click="booking.selectedRoom = room.name"
        >
          <p class="font-semibold">{{ room.name }}</p>
          <p class="text-sm text-rose-700">{{ room.price }}</p>
        </button>
      </div>
    </section>

    <section v-else-if="booking.step === 3" class="space-y-3">
      <h3 class="text-lg">Step 3: Expected Delivery Date</h3>
      <Input v-model="booking.expectedDeliveryDate" type="date" />
    </section>

    <section v-else-if="booking.step === 4" class="space-y-3">
      <h3 class="text-lg">Step 4: Mother Information</h3>
      <div class="grid gap-3 md:grid-cols-2">
        <Input v-model="booking.motherInfo.fullName" placeholder="Full Name" />
        <Input v-model="booking.motherInfo.email" type="email" placeholder="Email" />
        <Input v-model="booking.motherInfo.phoneNumber" placeholder="Phone Number" />
        <Input v-model="booking.motherInfo.emergencyContact" placeholder="Emergency Contact" />
        <Input v-model="booking.motherInfo.hospital" placeholder="Hospital" />
        <Input v-model="booking.motherInfo.expectedDueDate" type="date" placeholder="Expected Due Date" />
      </div>
    </section>

    <section v-else-if="booking.step === 5" class="space-y-3">
      <h3 class="text-lg">Step 5: Payment Summary</h3>
      <div class="space-y-2 rounded-2xl border border-rose-100 bg-secondary p-4 text-sm">
        <div v-for="item in summaryLines" :key="item.label" class="flex justify-between gap-4">
          <span class="text-rose-700">{{ item.label }}</span>
          <span class="font-medium">{{ item.value }}</span>
        </div>
      </div>
    </section>

    <section v-else class="space-y-3">
      <h3 class="text-lg">Step 6: Booking Confirmation</h3>
      <p class="rounded-2xl bg-primary p-4 text-sm text-rose-900">
        Your booking request has been submitted successfully. Our care concierge will contact you shortly.
      </p>
      <Button variant="secondary" @click="booking.resetBooking">Start New Booking</Button>
    </section>

    <div class="flex items-center justify-between">
      <Button variant="ghost" :disabled="booking.step === 1" @click="booking.previousStep">Back</Button>
      <Button v-if="booking.step < booking.totalSteps" :disabled="!canProceed" @click="booking.nextStep">Continue</Button>
    </div>
  </Card>
</template>
