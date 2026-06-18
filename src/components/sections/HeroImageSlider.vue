<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronLeft, ChevronRight } from '@lucide/vue'

type Slide = {
  src: string
  alt: string
}

const props = defineProps<{
  slides: Slide[]
}>()

const activeIndex = ref(0)
let timer: number | undefined

const hasSlides = computed(() => props.slides.length > 0)

function nextSlide() {
  if (!hasSlides.value) return
  activeIndex.value = (activeIndex.value + 1) % props.slides.length
}

function prevSlide() {
  if (!hasSlides.value) return
  activeIndex.value = (activeIndex.value - 1 + props.slides.length) % props.slides.length
}

function goToSlide(index: number) {
  activeIndex.value = index
}

function startAutoPlay() {
  stopAutoPlay()
  timer = window.setInterval(nextSlide, 3800)
}

function stopAutoPlay() {
  if (timer !== undefined) {
    window.clearInterval(timer)
    timer = undefined
  }
}

onMounted(startAutoPlay)
onBeforeUnmount(stopAutoPlay)
</script>

<template>
  <div
    class="group relative h-[290px] overflow-hidden rounded-[1.5rem] shadow-soft sm:h-[380px] sm:rounded-[1.9rem] lg:h-[470px] lg:rounded-[2.1rem]"
    @mouseenter="stopAutoPlay"
    @mouseleave="startAutoPlay"
  >
    <div class="h-full w-full">
      <img
        v-for="(slide, index) in slides"
        :key="slide.src"
        :src="slide.src"
        :alt="slide.alt"
        class="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700"
        :class="activeIndex === index ? 'opacity-100' : 'opacity-0'"
      />
    </div>

    <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

    <button
      class="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-content-center rounded-full bg-white/85 text-rose-700 opacity-100 shadow-glow transition sm:h-9 sm:w-9 sm:opacity-0 sm:group-hover:opacity-100"
      @click="prevSlide"
      aria-label="Previous slide"
    >
      <ChevronLeft class="h-5 w-5" />
    </button>

    <button
      class="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-content-center rounded-full bg-white/85 text-rose-700 opacity-100 shadow-glow transition sm:h-9 sm:w-9 sm:opacity-0 sm:group-hover:opacity-100"
      @click="nextSlide"
      aria-label="Next slide"
    >
      <ChevronRight class="h-5 w-5" />
    </button>

    <div class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
      <button
        v-for="(_, index) in slides"
        :key="index"
        class="h-2.5 rounded-full bg-white/75 transition-all"
        :class="activeIndex === index ? 'w-6 bg-[#dba2ac]' : 'w-2.5'"
        :aria-label="`Go to slide ${index + 1}`"
        @click="goToSlide(index)"
      />
    </div>
  </div>
</template>
