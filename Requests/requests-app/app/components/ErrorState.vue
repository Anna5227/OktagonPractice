<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  error: { statusCode?: number; statusMessage?: string; message?: string } | null
}>()
const emit = defineEmits<{ retry: [] }>()

const message = computed(() => {
  const code = props.error?.statusCode
  if (code === 429) return 'Слишком много запросов. Подождите немного и попробуйте снова.'
  if (code === 500) return 'На сервере произошла ошибка. Попробуйте ещё раз через минуту.'
  if (code === 404) return 'Запись не найдена.'
  return props.error?.statusMessage || props.error?.message || 'Не удалось загрузить данные.'
})
</script>

<template>
  <div class="card border-rose-200 bg-rose-50/60 p-6 text-center">
    <div class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600">
      <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      </svg>
    </div>
    <p class="font-medium text-rose-700">{{ message }}</p>
    <button class="btn-danger mt-4" @click="emit('retry')">Повторить запрос</button>
  </div>
</template>