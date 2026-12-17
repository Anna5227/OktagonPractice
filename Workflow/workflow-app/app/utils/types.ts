export type RequestStatus = 'new' | 'in_progress' | 'resolved' | 'closed'
export type RequestPriority = 'low' | 'medium' | 'high' | 'critical'

export interface User {
  id: string
  name: string
  email: string
  role: string
}

export interface Request {
  id: string
  title: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  createdAt: string
  updatedAt: string
  author: User
  assignee?: User
}

export interface TimelineEvent {
  id: string
  requestId: string
  type: 'created' | 'status_changed' | 'assigned' | 'commented'
  message: string
  createdAt: string
  author: User
}

export interface Comment {
  id: string
  requestId: string
  author: User
  text: string
  createdAt: string
}

export const STATUS_LABELS: Record<RequestStatus, string> = {
  new: 'Новая',
  in_progress: 'В работе',
  resolved: 'Решена',
  closed: 'Закрыта',
}

export const PRIORITY_LABELS: Record<RequestPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
  critical: 'Критический',
}