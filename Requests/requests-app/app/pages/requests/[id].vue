<script setup lang="ts">
import { computed } from 'vue'
import { mapRequest, PRIORITY_LABELS, STATUS_LABELS } from '~/utils/requestMapper'

const route = useRoute()

const { data: raw, pending, error, refresh } = await useFetch(
  () => `/api/requests/${route.params.id}`,
  { watch: [() => route.params.id] },
)

const request = computed(() => (raw.value ? mapRequest(raw.value) : null))

const statusClass: Record<string, string> = {
  new: 'badge-new',
  in_progress: 'badge-progress',
  done: 'badge-done',
  rejected: 'badge-rejected',
}
</script>

<template>
  <div class="page max-w-3xl">
    <NuxtLink
      to="/requests"
      class="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
    >
      <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path d="M15 18l-6-6 6-6" />
      </svg>
      Назад к списку
    </NuxtLink>

    <div v-if="pending" class="card mt-4 space-y-3 p-6">
      <div class="skeleton h-7 w-2/3" />
      <div class="skeleton h-4 w-full" />
      <div class="skeleton h-4 w-1/2" />
    </div>

    <ErrorState v-else-if="error" :error="error" class="mt-4" @retry="refresh" />

    <article v-else-if="request" class="card mt-4 p-6 sm:p-8">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="text-xs text-ink-muted">Заявка #{{ request.id }}</p>
          <h1 class="mt-1 text-2xl font-semibold text-ink">{{ request.title }}</h1>
        </div>
        <span :class="statusClass[request.status]">
          {{ STATUS_LABELS[request.status] }}
        </span>
      </div>

      <p class="mt-4 whitespace-pre-line text-ink">
        {{ request.description || 'Описание отсутствует' }}
      </p>

      <dl class="mt-8 grid grid-cols-1 gap-5 border-t border-surface-border pt-6 sm:grid-cols-2">
        <div>
          <dt class="text-xs uppercase tracking-wide text-ink-faint">Приоритет</dt>
          <dd class="mt-1 font-medium text-ink">{{ PRIORITY_LABELS[request.priority] }}</dd>
        </div>
        <div>
          <dt class="text-xs uppercase tracking-wide text-ink-faint">Клиент</dt>
          <dd class="mt-1 font-medium text-ink">{{ request.customerName }}</dd>
        </div>
        <div>
          <dt class="text-xs uppercase tracking-wide text-ink-faint">Исполнитель</dt>
          <dd class="mt-1 font-medium text-ink">{{ request.userName }}</dd>
        </div>
        <div>
          <dt class="text-xs uppercase tracking-wide text-ink-faint">Категория</dt>
          <dd class="mt-1 font-medium text-ink">{{ request.categoryName }}</dd>
        </div>
        <div>
          <dt class="text-xs uppercase tracking-wide text-ink-faint">Создана</dt>
          <dd class="mt-1 font-medium text-ink">
            {{ new Date(request.createdAt).toLocaleString('ru-RU') }}
          </dd>
        </div>
      </dl>
    </article>
  </div>
</template>