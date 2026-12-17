<script setup lang="ts">
defineProps<{ title?: string; description?: string }>()
</script>

<template>
  <div class="card border-dashed p-10 text-center">
    <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-ink-muted">
      <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
        <path d="M4 7h16M4 12h10M4 17h6" />
      </svg>
    </div>
    <p class="text-base font-semibold text-ink">
      {{ title ?? 'Ничего не найдено' }}
    </p>
    <p class="mt-1 text-sm text-ink-muted">
      {{ description ?? 'Попробуйте изменить условия поиска или сбросить фильтры.' }}
    </p>
  </div>
</template>