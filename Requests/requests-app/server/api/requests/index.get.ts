import { requests } from '../../utils/db'
import type { PaginatedResponse, ApiRequest } from '~/types/api'

export default defineEventHandler((event): PaginatedResponse<ApiRequest> => {
  const q = getQuery(event)

  if (q.simulate === '429') {
    throw createError({ statusCode: 429, statusMessage: 'Too Many Requests' })
  }
  if (q.simulate === '500') {
    throw createError({ statusCode: 500, statusMessage: 'Internal Server Error' })
  }

  const search = String(q.search ?? '').trim().toLowerCase()
  const status = String(q.status ?? '')
  const priority = String(q.priority ?? '')
  const categoryId = q.categoryId ? Number(q.categoryId) : null
  const sortBy = String(q.sortBy ?? 'createdAt')
  const sortDir = String(q.sortDir ?? 'desc') === 'asc' ? 'asc' : 'desc'
  const page = Math.max(1, Number(q.page ?? 1))
  const perPage = Math.min(50, Math.max(1, Number(q.perPage ?? 10)))

  let filtered = requests.filter((r) => {
    if (search && !r.title.toLowerCase().includes(search)) return false
    if (status && r.status !== status) return false
    if (priority && r.priority !== priority) return false
    if (categoryId && r.categoryId !== categoryId) return false
    return true
  })

  filtered = [...filtered].sort((a, b) => {
    const av = (a as any)[sortBy] ?? ''
    const bv = (b as any)[sortBy] ?? ''
    if (av < bv) return sortDir === 'asc' ? -1 : 1
    if (av > bv) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const start = (page - 1) * perPage
  const data = filtered.slice(start, start + perPage)

  return { data, meta: { page, perPage, total, totalPages } }
})