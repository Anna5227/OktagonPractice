import type {
  ApiRequest,
  ApiError,
  PaginatedResponse,
  RequestItem,
} from '~/types/api'
import { mapRequests } from '~/utils/requestMapper'

export function useRequests(params: {
  search: Ref<string>
  status: Ref<string>
  priority: Ref<string>
  categoryId: Ref<string>
  sortBy: Ref<string>
  sortDir: Ref<'asc' | 'desc'>
  page: Ref<number>
  perPage: Ref<number>
}) {
  const query = computed(() => ({
    search: params.search.value || undefined,
    status: params.status.value || undefined,
    priority: params.priority.value || undefined,
    categoryId: params.categoryId.value || undefined,
    sortBy: params.sortBy.value,
    sortDir: params.sortDir.value,
    page: params.page.value,
    perPage: params.perPage.value,
  }))

  const { data, pending, error, refresh } = useFetch<
    PaginatedResponse<ApiRequest>,
    ApiError
  >('/api/requests', {
    query,
    watch: [query],
    default: () => ({ data: [], meta: { page: 1, perPage: 10, total: 0, totalPages: 1 } }),
    transform: (res) => res, 
  })

  const items = computed<RequestItem[]>(() =>
    mapRequests(data.value?.data ?? []),
  )

  const meta = computed(() => data.value?.meta ?? { page: 1, perPage: 10, total: 0, totalPages: 1 })

  const isEmpty = computed(
    () => !pending.value && !error.value && items.value.length === 0,
  )

  return { items, meta, pending, error, refresh, isEmpty }
}