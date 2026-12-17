<script setup lang="ts">
defineProps<{ error: Error }>()
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
    <p class="text-red-700 font-medium">Что-то пошло не так</p>
    <p class="text-sm text-red-600 mt-1">{{ error.message }}</p>
    <button
      type="button"
      class="mt-4 px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 text-sm"
      @click="emit('retry')"
    >
      Повторить
    </button>
  </div>
</template>