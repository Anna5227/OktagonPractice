<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Профиль' })

const auth = useState<boolean>('auth', () => false)
function logout() {
  auth.value = false
  navigateTo('/login')
}
</script>

<template>
  <div class="max-w-lg">
    <h1 class="text-2xl font-semibold mb-4">Профиль</h1>
    <div class="bg-white border border-slate-200 rounded-lg p-5 space-y-2">
      <p><span class="text-slate-500">Имя:</span> Демо Пользователь</p>
      <p><span class="text-slate-500">Email:</span> demo@workflow.app</p>
      <p><span class="text-slate-500">Роль:</span> Менеджер</p>
    </div>
    <button
      type="button"
      class="mt-4 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
      @click="logout"
    >
      Выйти
    </button>
  </div>
</template>