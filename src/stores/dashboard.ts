import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDashboardStore = defineStore('dashboard', () => {
  const upcomingStay = ref({
    date: '2026-09-16',
    packageName: 'Gold Package',
    roomName: 'Deluxe Room',
  })

  const bookingStatus = ref('Confirmed')
  const paymentProgress = ref(72)
  const packageInformation = ref('28 days recovery journey with advanced lactation and nutrition support.')

  const adminStats = ref([
    { label: 'Total Active Bookings', value: 63 },
    { label: 'Occupancy Rate', value: '87%' },
    { label: 'Pending Service Requests', value: 14 },
    { label: 'Monthly Revenue', value: 'RM 482,000' },
  ])

  const serviceRequests = ref([
    'Nurse Assistance',
    'Meal Changes',
    'Extra Baby Care',
    'Housekeeping',
    'Wellness Session',
  ])

  return {
    upcomingStay,
    bookingStatus,
    paymentProgress,
    packageInformation,
    adminStats,
    serviceRequests,
  }
})
