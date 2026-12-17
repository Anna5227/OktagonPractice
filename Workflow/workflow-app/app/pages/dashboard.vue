<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Дашборд' })

const { data, pending, error, refresh } = useRequests()

const stats = computed(() => {
  if (!data.value) return null
  const byStatus = { new: 0, in_progress: 0, resolved: 0, closed: 0 }
  data.value.forEach((r) => byStatus[r.status]++)
  return byStatus
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-semibold mb-4">Дашборд</h1>
    <LoadingSkeleton v-if="pending" />
    <ErrorState v-else-if="error" :error="error" @retry="refresh" />
    <div v-else-if="stats" class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="bg-white border border-slate-200 rounded-lg p-4">
        <p class="text-sm text-slate-500">Новые</p>
        <p class="text-2xl font-semibold">{{ stats.new }}</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-lg p-4">
        <p class="text-sm text-slate-500">В работе</p>
        <p class="text-2xl font-semibold">{{ stats.in_progress }}</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-lg p-4">
        <p class="text-sm text-slate-500">Решены</p>
        <p class="text-2xl font-semibold">{{ stats.resolved }}</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-lg p-4">
        <p class="text-sm text-slate-500">Закрыты</p>
        <p class="text-2xl font-semibold">{{ stats.closed }}</p>
      </div>
    </div>
  </div>
</template>