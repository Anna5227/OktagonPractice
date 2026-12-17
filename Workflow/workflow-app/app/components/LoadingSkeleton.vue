<template>
  <div class="space-y-3" aria-busy="true" aria-label="Загрузка">
    <div v-for="i in 3" :key="i" class="bg-white border border-slate-200 rounded-lg p-4 animate-pulse">
      <div class="h-4 bg-slate-200 rounded w-2/3 mb-3" />
      <div class="h-3 bg-slate-200 rounded w-full mb-2" />
      <div class="h-3 bg-slate-200 rounded w-1/2" />
    </div>
  </div>
</template>