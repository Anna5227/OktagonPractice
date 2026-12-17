<script setup lang="ts">
import type { RequestItem } from '~/types/api'
import { PRIORITY_LABELS, STATUS_LABELS } from '~/utils/requestMapper'

defineProps<{ item: RequestItem }>()

const statusClass: Record<RequestItem['status'], string> = {
  new: 'badge-new',
  in_progress: 'badge-progress',
  done: 'badge-done',
  rejected: 'badge-rejected',
}
const priorityClass: Record<RequestItem['priority'], string> = {
  low: 'badge-low',
  medium: 'badge-medium',
  high: 'badge-high',
}
</script>

<template>
  <NuxtLink
    :to="`/requests/${item.id}`"
    class="card card-hover block p-4 sm:p-5"
  >
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <h3 class="truncate font-semibold text-ink">{{ item.title }}</h3>
        <p class="mt-1 text-xs text-ink-muted">
          #{{ item.id }} · {{ item.customerName }}
        </p>
      </div>
      <span :class="statusClass[item.status]">{{ STATUS_LABELS[item.status] }}</span>
    </div>

    <p v-if="item.description" class="mt-3 line-clamp-2 text-sm text-ink-muted">
      {{ item.description }}
    </p>

    <div class="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
      <span :class="priorityClass[item.priority]">{{ PRIORITY_LABELS[item.priority] }}</span>
      <span class="badge bg-slate-100 text-slate-600">{{ item.categoryName }}</span>
      <span class="ml-auto">{{ item.userName }}</span>
      <span>·</span>
      <span>{{ new Date(item.createdAt).toLocaleDateString('ru-RU') }}</span>
    </div>
  </NuxtLink>
</template>