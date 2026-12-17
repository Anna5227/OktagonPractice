<script setup lang="ts">
import type { RequestStatus, RequestPriority } from '~/utils/types'
import { STATUS_LABELS, PRIORITY_LABELS } from '~/utils/types'

const status = defineModel<RequestStatus | ''>('status', { default: '' })
const priority = defineModel<RequestPriority | ''>('priority', { default: '' })
</script>

<template>
  <div class="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row gap-3 sm:items-end">
    <label class="flex-1 flex flex-col text-sm">
      <span class="text-slate-700 mb-1">Статус</span>
      <select
        v-model="status"
        class="border border-slate-300 rounded px-3 py-2 bg-white focus:border-blue-500"
      >
        <option value="">Все</option>
        <option v-for="(label, key) in STATUS_LABELS" :key="key" :value="key">{{ label }}</option>
      </select>
    </label>
    <label class="flex-1 flex flex-col text-sm">
      <span class="text-slate-700 mb-1">Приоритет</span>
      <select
        v-model="priority"
        class="border border-slate-300 rounded px-3 py-2 bg-white focus:border-blue-500"
      >
        <option value="">Все</option>
        <option v-for="(label, key) in PRIORITY_LABELS" :key="key" :value="key">{{ label }}</option>
      </select>
    </label>
    <button
      type="button"
      class="px-4 py-2 rounded bg-slate-100 hover:bg-slate-200 text-sm disabled:opacity-50"
      :disabled="!status && !priority"
      @click="status = ''; priority = ''"
    >
      Сбросить
    </button>
  </div>
</template>