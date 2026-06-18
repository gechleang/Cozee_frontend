<script setup lang="ts">
import Card from '@/components/ui/Card.vue'
import BrandLogo from '@/components/layout/BrandLogo.vue'
import { useDashboardStore } from '@/stores/dashboard'

const dashboard = useDashboardStore()

const adminModules = [
  'Dashboard Analytics',
  'Booking Management',
  'Room Management',
  'Package Management',
  'Payment Tracking',
  'Customer Management',
  'Service Request Management',
  'Occupancy Reports',
]
</script>

<template>
  <main class="min-h-screen bg-rose-50">
    <div class="grid min-h-screen md:grid-cols-[250px_1fr]">
      <aside class="border-r border-rose-100 bg-white p-5">
        <BrandLogo compact text-size="sm" :subtitle="false" />
        <h1 class="mt-1 font-heading text-xl text-[#8f666d]">Admin</h1>
        <p class="mb-5 text-xs text-rose-600">Operations Control Panel</p>
        <nav class="space-y-2">
          <button v-for="item in adminModules" :key="item" class="w-full rounded-xl px-3 py-2 text-left text-sm text-rose-700 hover:bg-secondary">
            {{ item }}
          </button>
        </nav>
      </aside>

      <section class="space-y-6 p-5 sm:p-8">
        <header>
          <h2 class="text-3xl">Dashboard Analytics</h2>
          <p class="text-sm text-rose-700">Real-time visibility for bookings, occupancy, and service operations.</p>
        </header>

        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card v-for="stat in dashboard.adminStats" :key="stat.label">
            <p class="text-sm text-rose-600">{{ stat.label }}</p>
            <p class="mt-2 font-heading text-3xl">{{ stat.value }}</p>
          </Card>
        </div>

        <div class="grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 class="text-xl">Booking Management</h3>
            <ul class="mt-3 space-y-2 text-sm text-rose-700">
              <li>• Review incoming booking applications</li>
              <li>• Confirm package-room allocations</li>
              <li>• Track check-in and discharge schedules</li>
            </ul>
          </Card>

          <Card>
            <h3 class="text-xl">Payment Tracking</h3>
            <ul class="mt-3 space-y-2 text-sm text-rose-700">
              <li>• Monitor deposit and installment completion</li>
              <li>• Flag overdue balances</li>
              <li>• Export monthly financial reports</li>
            </ul>
          </Card>

          <Card>
            <h3 class="text-xl">Service Request Management</h3>
            <ul class="mt-3 space-y-2 text-sm text-rose-700">
              <li v-for="item in dashboard.serviceRequests" :key="item">• {{ item }}</li>
            </ul>
          </Card>

          <Card>
            <h3 class="text-xl">Occupancy Reports</h3>
            <p class="mt-3 text-sm text-rose-700">
              Live occupancy map and package utilization trends available in premium analytics export format.
            </p>
          </Card>
        </div>
      </section>
    </div>
  </main>
</template>
