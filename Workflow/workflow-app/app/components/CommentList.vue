<script setup lang="ts">
import type { Comment } from '~/utils/types'
import { formatDate } from '~/utils/formatDate'

defineProps<{ comments: Comment[] }>()
</script>

<template>
  <div v-if="comments.length === 0" class="text-sm text-slate-500">Комментариев пока нет</div>
  <ul v-else class="space-y-3">
    <li v-for="c in comments" :key="c.id" class="bg-white border border-slate-200 rounded-lg p-3">
      <p class="text-sm text-slate-800">{{ c.text }}</p>
      <p class="text-xs text-slate-500 mt-1">{{ c.author.name }} · {{ formatDate(c.createdAt) }}</p>
    </li>
  </ul>
</template>