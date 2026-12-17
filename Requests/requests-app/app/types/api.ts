export type RequestStatus = 'new' | 'in_progress' | 'done' | 'rejected'
export type RequestPriority = 'low' | 'medium' | 'high'

export interface ApiRequest {
  id: number
  title: string
  description?: string | null
  status: RequestStatus
  priority?: RequestPriority | null
  createdAt: string
  updatedAt?: string | null
  userId?: number | null
  customerId?: number | null
  categoryId?: number | null
  user?: ApiUser | null
  customer?: ApiCustomer | null
  category?: ApiCategory | null
}

export interface ApiUser {
  id: number
  name: string
  email?: string | null
}

export interface ApiCustomer {
  id: number
  name: string
  company?: string | null
}

export interface ApiCategory {
  id: number
  name: string
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    page: number
    perPage: number
    total: number
    totalPages: number
  }
}

export interface ApiError {
  statusCode: number
  message: string
}

export interface RequestItem {
  id: number
  title: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  createdAt: string
  updatedAt: string | null
  userName: string
  customerName: string
  categoryName: string
}