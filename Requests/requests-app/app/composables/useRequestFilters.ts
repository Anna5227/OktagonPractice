import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export interface FiltersState {
  search: string
  status: string
  priority: string
  categoryId: string
  sortBy: string
  sortDir: 'asc' | 'desc'
  page: number
  perPage: number
}

const DEFAULTS: FiltersState = {
  search: '',
  status: '',
  priority: '',
  categoryId: '',
  sortBy: 'createdAt',
  sortDir: 'desc',
  page: 1,
  perPage: 10,
}

export function useRequestFilters() {
  const route = useRoute()
  const router = useRouter()

  const fromQuery = (): FiltersState => ({
    search: String(route.query.search ?? DEFAULTS.search),
    status: String(route.query.status ?? DEFAULTS.status),
    priority: String(route.query.priority ?? DEFAULTS.priority),
    categoryId: String(route.query.categoryId ?? DEFAULTS.categoryId),
    sortBy: String(route.query.sortBy ?? DEFAULTS.sortBy),
    sortDir: route.query.sortDir === 'asc' ? 'asc' : 'desc',
    page: Math.max(1, Number(route.query.page ?? 1)),
    perPage: Math.max(1, Number(route.query.perPage ?? DEFAULTS.perPage)),
  })

  const filters = ref<FiltersState>(fromQuery())

  watch(
    () => route.query,
    () => {
      filters.value = fromQuery()
    },
  )

  watch(
    filters,
    (val) => {
      const query: Record<string, string> = {}
      if (val.search) query.search = val.search
      if (val.status) query.status = val.status
      if (val.priority) query.priority = val.priority
      if (val.categoryId) query.categoryId = val.categoryId
      if (val.sortBy !== DEFAULTS.sortBy) query.sortBy = val.sortBy
      if (val.sortDir !== DEFAULTS.sortDir) query.sortDir = val.sortDir
      if (val.page !== 1) query.page = String(val.page)
      if (val.perPage !== DEFAULTS.perPage) query.perPage = String(val.perPage)

      router.replace({ query })
    },
    { deep: true },
  )

  const searchInput = computed({
    get: () => filters.value.search,
    set: (v: string) => {
      filters.value.search = v
      filters.value.page = 1
    },
  })

  const debouncedSearch = useDebounce(
    computed(() => filters.value.search),
    400,
  )

  return { filters, searchInput, debouncedSearch }
}