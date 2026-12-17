<script setup lang="ts">
import type { RequestStatus } from '~/utils/types'
import { STATUS_LABELS } from '~/utils/types'

const props = defineProps<{ status: RequestStatus }>()

const classes = computed(() => {
  switch (props.status) {
    case 'new': return 'bg-blue-100 text-blue-800'
    case 'in_progress': return 'bg-yellow-100 text-yellow-800'
    case 'resolved': return 'bg-green-100 text-green-800'
    case 'closed': return 'bg-slate-100 text-slate-700'
  }
})
</script>

<template>
  <span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="classes">
    {{ STATUS_LABELS[status] }}
  </span>
</template>