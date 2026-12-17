<script setup lang="ts">
definePageMeta({ layout: 'public' })

const auth = useState<boolean>('auth', () => false)
const email = ref('')
const password = ref('')

function login() {
  auth.value = true
  navigateTo('/dashboard')
}
</script>

<template>
  <form
    class="bg-white border border-slate-200 rounded-lg p-6 w-full max-w-sm shadow-sm"
    @submit.prevent="login"
  >
    <h1 class="text-xl font-semibold mb-4">Вход в WorkFlow</h1>
    <label class="block mb-3">
      <span class="text-sm text-slate-700">Email</span>
      <input
        v-model="email"
        type="email"
        required
        class="mt-1 w-full border border-slate-300 rounded px-3 py-2 focus:border-blue-500"
      >
    </label>
    <label class="block mb-4">
      <span class="text-sm text-slate-700">Пароль</span>
      <input
        v-model="password"
        type="password"
        required
        class="mt-1 w-full border border-slate-300 rounded px-3 py-2 focus:border-blue-500"
      >
    </label>
    <button
      type="submit"
      class="w-full bg-blue-600 hover:bg-blue-700 text-white rounded py-2 font-medium"
    >
      Войти
    </button>
  </form>
</template>