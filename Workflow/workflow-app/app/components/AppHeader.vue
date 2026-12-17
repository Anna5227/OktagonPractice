<script setup lang="ts">
const emit = defineEmits<{ logout: [] }>()
const route = useRoute()
const links = [
  { to: '/dashboard', label: 'Дашборд' },
  { to: '/requests', label: 'Заявки' },
  { to: '/profile', label: 'Профиль' },
]
</script>

<template>
  <header class="border-b border-slate-200 bg-white">
    <nav class="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
      <NuxtLink to="/dashboard" class="font-semibold text-lg">WorkFlow</NuxtLink>
      <ul class="flex items-center gap-2 sm:gap-4">
        <li v-for="l in links" :key="l.to">
          <NuxtLink
            :to="l.to"
            class="px-2 py-1 rounded hover:bg-slate-100 text-sm"
            :class="route.path.startsWith(l.to) ? 'text-blue-600 font-medium' : 'text-slate-700'"
          >
            {{ l.label }}
          </NuxtLink>
        </li>
        <li>
          <button
            type="button"
            class="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-sm"
            @click="emit('logout')"
          >
            Выйти
          </button>
        </li>
      </ul>
    </nav>
  </header>
</template>