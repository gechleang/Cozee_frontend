<script setup lang="ts">
import { reactive, ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import { contactDetails } from '@/data/content'
import { sendContactMessage } from '@/services/api'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: '',
})

const status = ref('')
const isSubmitting = ref(false)

async function submitForm() {
  isSubmitting.value = true
  status.value = ''
  try {
    await sendContactMessage(form)
    status.value = 'Thank you. Our concierge team will reach out shortly.'
    form.name = ''
    form.email = ''
    form.phone = ''
    form.message = ''
  } catch {
    status.value = 'We could not submit right now. Please try again later.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="container-shell space-y-8 py-14">
    <header class="text-center">
      <h1 class="text-4xl">Contact Cozee Care</h1>
      <p class="mt-3 text-sm text-rose-700">Speak with our care concierge for package details and availability.</p>
    </header>

    <div class="grid gap-6 lg:grid-cols-2">
      <Card>
        <h2 class="text-2xl">Contact Form</h2>
        <form class="mt-4 space-y-3" @submit.prevent="submitForm">
          <Input v-model="form.name" placeholder="Your Name" />
          <Input v-model="form.email" type="email" placeholder="Email" />
          <Input v-model="form.phone" placeholder="Phone" />
          <textarea
            v-model="form.message"
            placeholder="How can we help you?"
            class="min-h-28 w-full rounded-2xl border border-rose-200 bg-white p-4 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
          <Button type="submit" :disabled="isSubmitting" class="w-full">{{ isSubmitting ? 'Sending...' : 'Send Message' }}</Button>
          <p v-if="status" class="text-sm text-rose-700">{{ status }}</p>
        </form>
      </Card>

      <div class="space-y-6">
        <Card>
          <h2 class="text-2xl">WhatsApp</h2>
          <p class="mt-2 text-sm text-rose-700">Fast support for package and booking inquiries.</p>
          <a :href="contactDetails.whatsapp" target="_blank" rel="noreferrer" class="mt-4 inline-flex rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
            Chat on WhatsApp
          </a>
        </Card>

        <Card>
          <h2 class="text-2xl">Google Maps</h2>
          <iframe
            title="Cozee Care map"
            class="mt-4 h-64 w-full rounded-2xl"
            loading="lazy"
            src="https://maps.google.com/maps?q=Kuala%20Lumpur&t=&z=13&ie=UTF8&iwloc=&output=embed"
          />
        </Card>

        <Card>
          <h2 class="text-2xl">Social Media</h2>
          <div class="mt-3 flex gap-3 text-sm">
            <a class="rounded-full bg-secondary px-4 py-2" :href="contactDetails.social.instagram" target="_blank" rel="noreferrer">Instagram</a>
            <a class="rounded-full bg-secondary px-4 py-2" :href="contactDetails.social.facebook" target="_blank" rel="noreferrer">Facebook</a>
            <a class="rounded-full bg-secondary px-4 py-2" :href="contactDetails.social.tiktok" target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </Card>
      </div>
    </div>
  </main>
</template>
