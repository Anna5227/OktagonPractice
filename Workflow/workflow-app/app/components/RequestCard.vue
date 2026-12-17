<script setup lang="ts">
import type { Request } from '~/utils/types'
import { formatDate } from '~/utils/formatDate'

defineProps<{ request: Request }>()
</script>

<template>
  <article class="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <NuxtLink
        :to="`/requests/${request.id}`"
        class="font-semibold text-slate-900 hover:text-blue-600"
      >
        {{ request.id }} — {{ request.title }}
      </NuxtLink>
      <div class="flex gap-2">
        <StatusBadge :status="request.status" />
        <PriorityBadge :priority="request.priority" />
      </div>
    </div>
    <p class="mt-2 text-sm text-slate-600 line-clamp-2">{{ request.description }}</p>
    <p class="mt-2 text-xs text-slate-500">
      Автор: {{ request.author.name }} · {{ formatDate(request.createdAt) }}
    </p>
  </article>
</template>