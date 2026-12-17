<script setup lang="ts">
import type { TimelineEvent } from '~/utils/types'
import { formatDate } from '~/utils/formatDate'

defineProps<{ events: TimelineEvent[] }>()
</script>

<template>
  <ol class="relative border-l border-slate-200 ml-2 space-y-4">
    <li v-for="e in events" :key="e.id" class="ml-4">
      <span class="absolute -left-1.5 w-3 h-3 bg-blue-500 rounded-full" />
      <p class="text-sm text-slate-800">{{ e.message }}</p>
      <p class="text-xs text-slate-500">{{ e.author.name }} · {{ formatDate(e.createdAt) }}</p>
    </li>
  </ol>
</template>