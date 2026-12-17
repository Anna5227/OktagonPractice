import type { Request, RequestStatus, RequestPriority } from '~/utils/types'
import { mockRequests } from '~/utils/mockRequests'

export function useRequests(options?: {
  status?: Ref<RequestStatus | ''>
  priority?: Ref<RequestPriority | ''>
}) {
  const data = ref<Request[] | null>(null)
  const pending = ref(true)
  const error = ref<Error | null>(null)

  async function load() {
    pending.value = true
    error.value = null
    try {
      await new Promise((r) => setTimeout(r, 400))
      data.value = [...mockRequests]
    } catch (e) {
      error.value = e as Error
    } finally {
      pending.value = false
    }
  }

  onMounted(load)

  const filtered = computed(() => {
    if (!data.value) return null
    return data.value.filter((r) => {
      const s = options?.status?.value
      const p = options?.priority?.value
      return (!s || r.status === s) && (!p || r.priority === p)
    })
  })

  return { data, filtered, pending, error, refresh: load }
}