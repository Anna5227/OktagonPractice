import type { ApiRequest, RequestItem } from '~/types/api'

const STATUS_FALLBACK: RequestItem['status'] = 'new'
const PRIORITY_FALLBACK: RequestItem['priority'] = 'medium'

export function mapRequest(raw: ApiRequest): RequestItem {
  return {
    id: raw.id,
    title: raw.title?.trim() || `Заявка #${raw.id}`,
    description: raw.description?.trim() ?? '',
    status: raw.status ?? STATUS_FALLBACK,
    priority: raw.priority ?? PRIORITY_FALLBACK,
    createdAt: raw.createdAt ?? new Date().toISOString(),
    updatedAt: raw.updatedAt ?? null,
    userName: raw.user?.name ?? '—',
    customerName: raw.customer?.name ?? '—',
    categoryName: raw.category?.name ?? 'Без категории',
  }
}

export function mapRequests(list: ApiRequest[]): RequestItem[] {
  return list.map(mapRequest)
}

export const STATUS_LABELS: Record<RequestItem['status'], string> = {
  new: 'Новая',
  in_progress: 'В работе',
  done: 'Завершена',
  rejected: 'Отклонена',
}

export const PRIORITY_LABELS: Record<RequestItem['priority'], string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}