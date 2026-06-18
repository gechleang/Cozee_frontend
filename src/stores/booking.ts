import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

type MotherInfo = {
  fullName: string
  email: string
  phoneNumber: string
  emergencyContact: string
  hospital: string
  expectedDueDate: string
}

export const useBookingStore = defineStore('booking', () => {
  const step = ref(1)
  const selectedPackage = ref('')
  const selectedRoom = ref('')
  const expectedDeliveryDate = ref('')
  const motherInfo = ref<MotherInfo>({
    fullName: '',
    email: '',
    phoneNumber: '',
    emergencyContact: '',
    hospital: '',
    expectedDueDate: '',
  })

  const totalSteps = 6
  const progress = computed(() => Math.round((step.value / totalSteps) * 100))

  function nextStep() {
    if (step.value < totalSteps) {
      step.value += 1
    }
  }

  function previousStep() {
    if (step.value > 1) {
      step.value -= 1
    }
  }

  function resetBooking() {
    step.value = 1
    selectedPackage.value = ''
    selectedRoom.value = ''
    expectedDeliveryDate.value = ''
    motherInfo.value = {
      fullName: '',
      email: '',
      phoneNumber: '',
      emergencyContact: '',
      hospital: '',
      expectedDueDate: '',
    }
  }

  return {
    step,
    totalSteps,
    progress,
    selectedPackage,
    selectedRoom,
    expectedDeliveryDate,
    motherInfo,
    nextStep,
    previousStep,
    resetBooking,
  }
})
