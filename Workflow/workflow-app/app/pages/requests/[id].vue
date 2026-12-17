<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
const route = useRoute()
const id = computed(() => route.params.id as string)

const { request, timeline, comments, pending, error, refresh } = useRequestDetail(id)

useHead({ title: computed(() => request.value ? `Заявка ${request.value.id}` : 'Заявка') })
</script>

<template>
  <div class="space-y-6">
    <NuxtLink to="/requests" class="text-sm text-blue-600 hover:underline">← К списку</NuxtLink>

    <LoadingSkeleton v-if="pending" />
    <ErrorState v-else-if="error" :error="error" @retry="refresh" />
    <template v-else-if="request">
      <header class="bg-white border border-slate-200 rounded-lg p-5">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h1 class="text-xl font-semibold">{{ request.id }} — {{ request.title }}</h1>
          <div class="flex gap-2">
            <StatusBadge :status="request.status" />
            <PriorityBadge :priority="request.priority" />
          </div>
        </div>
        <p class="mt-3 text-slate-700">{{ request.description }}</p>
        <p class="mt-3 text-xs text-slate-500">
          Автор: {{ request.author.name }} · Создана: {{ formatDate(request.createdAt) }}
          <span v-if="request.assignee"> · Исполнитель: {{ request.assignee.name }}</span>
        </p>
      </header>

      <section class="bg-white border border-slate-200 rounded-lg p-5">
        <h2 class="font-semibold mb-3">История</h2>
        <Timeline :events="timeline" />
      </section>

      <section class="bg-white border border-slate-200 rounded-lg p-5">
        <h2 class="font-semibold mb-3">Комментарии</h2>
        <CommentList :comments="comments" />
      </section>
    </template>
  </div>
</template>