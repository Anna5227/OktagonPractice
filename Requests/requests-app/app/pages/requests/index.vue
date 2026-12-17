<script setup lang="ts">
import { computed } from 'vue'
import { useRequestFilters } from '~/composables/useRequestFilters'
import { useRequests } from '~/composables/useRequests'

const { filters, searchInput, debouncedSearch } = useRequestFilters()

const { items, meta, pending, error, refresh, isEmpty } = useRequests({
  search: debouncedSearch,
  status: computed(() => filters.value.status),
  priority: computed(() => filters.value.priority),
  categoryId: computed(() => filters.value.categoryId),
  sortBy: computed(() => filters.value.sortBy),
  sortDir: computed(() => filters.value.sortDir),
  page: computed(() => filters.value.page),
  perPage: computed(() => filters.value.perPage),
})

const { data: categories } = await useFetch('/api/categories', {
  default: () => [],
})

const filterModel = computed({
  get: () => ({
    status: filters.value.status,
    priority: filters.value.priority,
    categoryId: filters.value.categoryId,
    sortBy: filters.value.sortBy,
    sortDir: filters.value.sortDir,
  }),
  set: (v) => {
    filters.value = { ...filters.value, ...v, page: 1 }
  },
})

function goToPage(p: number) {
  filters.value.page = p
}
</script>

<template>
  <div class="page">
    <header class="mb-6 flex items-end justify-between gap-4">
      <div>
        <h1 class="page-title">Заявки</h1>
        <p class="mt-1 text-sm text-ink-muted">
          Всего: {{ meta.total }}
        </p>
      </div>
    </header>

    <section class="mb-4 space-y-3">
      <SearchInput v-model="searchInput" />
      <FilterBar v-model:filters="filterModel" :categories="categories ?? []" />
    </section>

    <ErrorState v-if="error" :error="error" @retry="refresh" />

    <template v-else>
      <div v-if="pending" class="space-y-3">
        <RequestSkeleton v-for="n in 5" :key="n" />
      </div>

      <EmptyState v-else-if="isEmpty" />

      <div v-else class="space-y-3">
        <RequestCard v-for="item in items" :key="item.id" :item="item" />
      </div>

      <nav
        v-if="!pending && !isEmpty"
        class="mt-6 flex items-center justify-between gap-4 text-sm"
      >
        <span class="text-ink-muted">
          Страница {{ meta.page }} из {{ meta.totalPages }}
        </span>
        <div class="flex gap-2">
          <button
            class="btn-ghost"
            :disabled="meta.page <= 1"
            @click="goToPage(meta.page - 1)"
          >
            Назад
          </button>
          <button
            class="btn-ghost"
            :disabled="meta.page >= meta.totalPages"
            @click="goToPage(meta.page + 1)"
          >
            Вперёд
          </button>
        </div>
      </nav>
    </template>
  </div>
</template>