<script setup lang="ts">
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import Input from '@/components/ui/Input.vue'
import { reactive } from 'vue'

const loginForm = reactive({
  email: '',
  password: '',
})
</script>

<template>
  <main class="container-shell grid min-h-[70vh] place-items-center py-14">
    <Card class="w-full max-w-md">
      <h1 class="text-3xl">Welcome Back</h1>
      <p class="mt-2 text-sm text-rose-700">Sign in to access your Cozee Care dashboard.</p>
      <form class="mt-5 space-y-3">
        <Input v-model="loginForm.email" type="email" placeholder="Email" />
        <Input v-model="loginForm.password" type="password" placeholder="Password" />
        <Button class="w-full">Login</Button>
      </form>
    </Card>
  </main>
</template>
