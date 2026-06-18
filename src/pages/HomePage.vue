<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Baby, HeartHandshake, Soup, Sparkles } from '@lucide/vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import HeroImageSlider from '@/components/sections/HeroImageSlider.vue'
import mumPics from '@/assets/mum-pics.jpg'
import takeCare from '@/assets/take care.jpg'
import { contactDetails, faqs, testimonials, whyChooseUs } from '@/data/content'

const reassurancePoints = [
  {
    title: 'REST & RECOVERY',
    description: 'We help mums heal body and mind.',
    icon: HeartHandshake,
  },
  {
    title: 'NUTRITIOUS MEALS',
    description: 'Specially prepared to nourish and restore.',
    icon: Soup,
  },
  {
    title: 'BABY CARE SUPPORT',
    description: 'Professional guidance for you and your baby.',
    icon: Baby,
  },
  {
    title: 'EMOTIONAL WELL-BEING',
    description: 'A calm, loving space for you to thrive.',
    icon: Sparkles,
  },
]

const heroSlides = [
  {
    src: mumPics,
    alt: 'Mother holding baby',
  },
  {
    src: takeCare,
    alt: 'Nurse supporting new mother and baby',
  },
]
</script>

<template>
  <main>
    <section class="hero-gradient overflow-hidden border-b border-rose-100">
      <div class="container-shell grid items-center gap-6 py-10 sm:gap-8 sm:py-14 md:grid-cols-[1.05fr_1fr] md:py-20">
        <div class="animate-fade-up space-y-5">
          <div>
            <p class="text-xs uppercase tracking-[0.22em] text-sage">Luxury Maternity Confinement</p>
            <h1 class="mt-3 text-3xl leading-none text-[#b77f88] sm:text-6xl">New Mums</h1>
            <p class="font-heading text-2xl italic text-[#c89299] sm:text-5xl">to stay with us?</p>
          </div>

          <div class="space-y-4">
            <article v-for="item in reassurancePoints" :key="item.title" class="flex gap-4">
              <span class="mt-1 grid h-12 w-12 shrink-0 place-content-center rounded-full border border-[#e3bdc5] bg-[#f3d8de] text-[#b17881] shadow-glow">
                <component :is="item.icon" class="h-5 w-5" />
              </span>
              <div>
                <h3 class="text-base font-semibold tracking-wide text-sage">{{ item.title }}</h3>
                <p class="text-sm text-[#7f8579]">{{ item.description }}</p>
              </div>
            </article>
          </div>

          <div class="flex flex-wrap gap-3 pt-1">
            <RouterLink to="/booking"><Button size="lg">Book Your Stay</Button></RouterLink>
            <RouterLink to="/packages"><Button variant="secondary" size="lg">Explore Packages</Button></RouterLink>
          </div>
        </div>

        <div class="relative">
          <HeroImageSlider :slides="heroSlides" />

          <div class="absolute right-3 top-3 rounded-full border border-[#ddb4bc] bg-white/90 px-4 py-3 text-center shadow-glow sm:right-5 sm:top-5 sm:px-6 sm:py-5">
            <p class="text-[9px] uppercase tracking-[0.13em] text-sage sm:text-[11px] sm:tracking-[0.16em]">Our Cozee Care</p>
            <p class="font-heading text-2xl leading-none text-[#c1848e] sm:text-3xl">3 Months</p>
            <p class="text-[9px] uppercase tracking-[0.12em] text-sage sm:text-[11px] sm:tracking-[0.15em]">Open For Booking</p>
          </div>

          <div class="absolute bottom-4 right-3 rounded-xl border border-[#dcadb6] bg-[#d9a4ae]/95 px-3 py-2 text-center text-white shadow-soft sm:bottom-5 sm:right-5 sm:rounded-2xl sm:px-5 sm:py-3">
            <p class="text-[10px] tracking-[0.12em] sm:text-xs sm:tracking-[0.15em]">FOR AUGUST MUMMY</p>
            <p class="text-[10px] tracking-[0.12em] sm:text-xs sm:tracking-[0.15em]">AND BABY ON WARD</p>
          </div>
        </div>
      </div>
    </section>

    <section class="container-shell space-y-12 py-12 sm:space-y-16 sm:py-16">
      <div class="space-y-6">
        <div class="text-center">
          <p class="text-xs uppercase tracking-[0.2em] text-sage">Company Profile</p>
          <h2 class="mt-2 text-4xl text-[#ad727b]">Cozee Care Profile</h2>
          <p class="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[#7f8579]">
            Cozee Care Confinement Centre is a luxury postpartum wellness residence that combines compassionate nursing, restorative nutrition, and boutique hospitality for modern mothers.
          </p>
        </div>

        <div class="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Card class="bg-white/95">
            <h3 class="text-2xl text-[#b17881]">Identity & Direction</h3>
            <div class="mt-4 space-y-4 text-sm leading-relaxed text-[#7f8579]">
              <p><span class="font-semibold text-[#8f666d]">Vision:</span> To become Malaysia's most trusted luxury confinement destination for holistic maternal recovery.</p>
              <p><span class="font-semibold text-[#8f666d]">Mission:</span> To provide every new mother with personalized medical-grade care, emotional support, and a warm healing environment.</p>
              <p><span class="font-semibold text-[#8f666d]">Positioning:</span> A five-star hotel-style stay integrated with expert postpartum and newborn support services.</p>
            </div>
          </Card>

          <Card class="bg-primary/35">
            <h3 class="text-2xl text-[#b17881]">Signature Promise</h3>
            <div class="mt-4 space-y-4">
              <article v-for="item in reassurancePoints" :key="`profile-${item.title}`" class="rounded-2xl bg-white/80 p-3">
                <h4 class="text-sm font-semibold tracking-wide text-sage">{{ item.title }}</h4>
                <p class="mt-1 text-sm text-[#7f8579]">{{ item.description }}</p>
              </article>
            </div>
          </Card>
        </div>

        <Card class="bg-secondary/90">
          <h3 class="text-2xl text-[#b17881]">Why Choose Us</h3>
          <div class="mt-4 grid gap-4 md:grid-cols-3">
            <article v-for="item in whyChooseUs" :key="item.title" class="rounded-2xl bg-white/85 p-4">
              <h4 class="text-lg">{{ item.title }}</h4>
              <p class="text-sm text-[#7f8579]">{{ item.description }}</p>
            </article>
          </div>
        </Card>
      </div>

      <div>
        <h2 class="mb-6 text-3xl">Testimonials</h2>
        <div class="grid gap-4 md:grid-cols-3">
          <Card v-for="item in testimonials" :key="item.name" class="bg-secondary/80">
            <p class="text-sm text-rose-700">“{{ item.quote }}”</p>
            <p class="mt-4 font-medium">{{ item.name }}</p>
          </Card>
        </div>
      </div>

      <div>
        <h2 class="mb-6 text-3xl">Frequently Asked Questions</h2>
        <div class="grid gap-4 md:grid-cols-3">
          <Card v-for="faq in faqs" :key="faq.question">
            <h3 class="text-lg">{{ faq.question }}</h3>
            <p class="mt-2 text-sm text-rose-700">{{ faq.answer }}</p>
          </Card>
        </div>
      </div>

      <Card class="bg-primary/50">
        <h2 class="text-2xl sm:text-3xl">Contact Information</h2>
        <div class="mt-4 grid gap-3 text-sm leading-relaxed text-rose-800 md:grid-cols-3">
          <p class="break-words">Phone: {{ contactDetails.phone }}</p>
          <p class="break-words">Email: {{ contactDetails.email }}</p>
          <p class="break-words">Address: {{ contactDetails.address }}</p>
        </div>
      </Card>
    </section>
  </main>
</template>
