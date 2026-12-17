<script setup lang="ts">
import type { ApiCategory } from '~/types/api'

const props = defineProps<{ categories: ApiCategory[] }>()

const filters = defineModel<{
  status: string
  priority: string
  categoryId: string
  sortBy: string
  sortDir: 'asc' | 'desc'
}>('filters', { required: true })

function set<K extends keyof typeof filters.value>(
  key: K,
  value: (typeof filters.value)[K],
) {
  filters.value = { ...filters.value, [key]: value }
}
</script>

<template>
  <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    <select
      :value="filters.status"
      class="field-select w-full"
      @change="set('status', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">Все статусы</option>
      <option value="new">Новая</option>
      <option value="in_progress">В работе</option>
      <option value="done">Завершена</option>
      <option value="rejected">Отклонена</option>
    </select>

    <select
      :value="filters.priority"
      class="field-select w-full"
      @change="set('priority', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">Любой приоритет</option>
      <option value="low">Низкий</option>
      <option value="medium">Средний</option>
      <option value="high">Высокий</option>
    </select>

    <select
      :value="filters.categoryId"
      class="field-select w-full"
      @change="set('categoryId', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">Все категории</option>
      <option v-for="c in props.categories" :key="c.id" :value="String(c.id)">
        {{ c.name }}
      </option>
    </select>

    <select
      :value="filters.sortBy"
      class="field-select w-full"
      @change="set('sortBy', ($event.target as HTMLSelectElement).value)"
    >
      <option value="createdAt">По дате</option>
      <option value="title">По названию</option>
      <option value="status">По статусу</option>
    </select>

    <select
      :value="filters.sortDir"
      class="field-select w-full"
      @change="set('sortDir', ($event.target as HTMLSelectElement).value as 'asc' | 'desc')"
    >
      <option value="desc">Сначала новые</option>
      <option value="asc">Сначала старые</option>
    </select>
  </div>
</template>