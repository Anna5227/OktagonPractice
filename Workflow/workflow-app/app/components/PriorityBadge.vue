<script setup lang="ts">
import type { RequestPriority } from '~/utils/types'
import { PRIORITY_LABELS } from '~/utils/types'

const props = defineProps<{ priority: RequestPriority }>()

const classes = computed(() => {
  switch (props.priority) {
    case 'low': return 'bg-slate-100 text-slate-700'
    case 'medium': return 'bg-blue-100 text-blue-800'
    case 'high': return 'bg-orange-100 text-orange-800'
    case 'critical': return 'bg-red-100 text-red-800'
  }
})
</script>

<template>
  <span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="classes">
    {{ PRIORITY_LABELS[priority] }}
  </span>
</template>