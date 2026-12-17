import type { Request, TimelineEvent, Comment } from '~/utils/types'
import { mockRequests, mockTimeline, mockComments } from '~/utils/mockRequests'

export function useRequestDetail(id: Ref<string>) {
  const request = ref<Request | null>(null)
  const timeline = ref<TimelineEvent[]>([])
  const comments = ref<Comment[]>([])
  const pending = ref(true)
  const error = ref<Error | null>(null)

  async function load() {
    pending.value = true
    error.value = null
    try {
      await new Promise((r) => setTimeout(r, 300))
      const found = mockRequests.find((r) => r.id === id.value)
      if (!found) throw new Error('Заявка не найдена')
      request.value = found
      timeline.value = mockTimeline.filter((t) => t.requestId === id.value)
      comments.value = mockComments.filter((c) => c.requestId === id.value)
    } catch (e) {
      error.value = e as Error
    } finally {
      pending.value = false
    }
  }

  watch(id, load, { immediate: true })

  return { request, timeline, comments, pending, error, refresh: load }
}