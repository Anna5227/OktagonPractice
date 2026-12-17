<script setup lang="ts">
import type { Request } from '~/utils/types'

defineProps<{
  requests: Request[] | null
  pending: boolean
  error: Error | null
}>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <div>
    <LoadingSkeleton v-if="pending" />
    <ErrorState v-else-if="error" :error="error" @retry="$emit('retry')" />
    <div v-else-if="!requests || requests.length === 0" class="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500">
      Заявок не найдено
    </div>
    <div v-else class="space-y-3">
      <RequestCard v-for="r in requests" :key="r.id" :request="r" />
    </div>
  </div>
</template>