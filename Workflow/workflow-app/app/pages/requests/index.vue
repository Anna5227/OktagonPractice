<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Заявки' })

const status = ref<'' | 'new' | 'in_progress' | 'resolved' | 'closed'>('')
const priority = ref<'' | 'low' | 'medium' | 'high' | 'critical'>('')

const { filtered, pending, error, refresh } = useRequests({ status, priority })
</script>

<template>
  <div class="space-y-4">
    <h1 class="text-2xl font-semibold">Заявки</h1>
    <FilterBar v-model:status="status" v-model:priority="priority" />
    <RequestList
      :requests="filtered"
      :pending="pending"
      :error="error"
      @retry="refresh"
    />
  </div>
</template>