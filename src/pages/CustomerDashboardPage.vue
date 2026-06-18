<script setup lang="ts">
import { computed, ref } from 'vue'
import Card from '@/components/ui/Card.vue'
import Progress from '@/components/ui/Progress.vue'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import BrandLogo from '@/components/layout/BrandLogo.vue'
import { useDashboardStore } from '@/stores/dashboard'

const dashboard = useDashboardStore()
const sections = ['Dashboard', 'My Bookings', 'Payments', 'Service Requests', 'Profile']
const activeSection = ref('Dashboard')
const selectedRequest = ref('Nurse Assistance')
const note = ref('')

const requestSummary = computed(() => `${selectedRequest.value}${note.value ? ` - ${note.value}` : ''}`)
</script>

<template>
  <main class="min-h-screen bg-secondary/60">
    <div class="grid min-h-screen md:grid-cols-[250px_1fr]">
      <aside class="border-r border-rose-100 bg-white p-5">
        <BrandLogo compact text-size="sm" :subtitle="false" />
        <p class="mb-5 mt-1 text-xs text-rose-600">Customer Dashboard</p>
        <nav class="space-y-2">
          <button
            v-for="item in sections"
            :key="item"
            class="w-full rounded-xl px-3 py-2 text-left text-sm font-medium"
            :class="activeSection === item ? 'bg-primary text-rose-950' : 'text-rose-700 hover:bg-secondary'"
            @click="activeSection = item"
          >
            {{ item }}
          </button>
        </nav>
      </aside>

      <section class="p-5 sm:p-8">
        <header class="mb-6">
          <h2 class="text-3xl">{{ activeSection }}</h2>
          <p class="text-sm text-rose-700">Manage your stay, services, and care preferences.</p>
        </header>

        <div class="grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 class="text-xl">Upcoming Stay</h3>
            <p class="mt-2 text-sm text-rose-700">Date: {{ dashboard.upcomingStay.date }}</p>
            <p class="text-sm text-rose-700">Package: {{ dashboard.upcomingStay.packageName }}</p>
            <p class="text-sm text-rose-700">Room: {{ dashboard.upcomingStay.roomName }}</p>
          </Card>

          <Card>
            <h3 class="text-xl">Booking Status</h3>
            <p class="mt-2 text-sm text-rose-700">Current status: {{ dashboard.bookingStatus }}</p>
            <h4 class="mt-4 text-sm font-semibold">Payment Progress</h4>
            <Progress class="mt-2" :value="dashboard.paymentProgress" />
            <p class="mt-2 text-xs text-rose-600">{{ dashboard.paymentProgress }}% paid</p>
          </Card>

          <Card class="lg:col-span-2">
            <h3 class="text-xl">Package Information</h3>
            <p class="mt-2 text-sm text-rose-700">{{ dashboard.packageInformation }}</p>
          </Card>

          <Card class="lg:col-span-2">
            <h3 class="text-xl">Service Request Module</h3>
            <p class="mt-2 text-sm text-rose-700">Request support from our care team.</p>
            <div class="mt-4 grid gap-3 md:grid-cols-3">
              <button
                v-for="request in dashboard.serviceRequests"
                :key="request"
                class="rounded-2xl border p-3 text-left text-sm"
                :class="selectedRequest === request ? 'border-accent bg-primary/40' : 'border-rose-100 bg-white'"
                @click="selectedRequest = request"
              >
                {{ request }}
              </button>
            </div>
            <div class="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
              <Input v-model="note" placeholder="Add notes for your request" />
              <Button>Submit Request</Button>
            </div>
            <p class="mt-3 text-xs text-rose-600">Current request: {{ requestSummary }}</p>
          </Card>
        </div>
      </section>
    </div>
  </main>
</template>
