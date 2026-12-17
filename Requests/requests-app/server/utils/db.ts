import type { ApiRequest, ApiUser, ApiCustomer, ApiCategory } from '~/types/api'

export const users: ApiUser[] = [
  { id: 1, name: 'Иван Петров', email: 'ivan@example.com' },
  { id: 2, name: 'Мария Смирнова', email: 'maria@example.com' },
  { id: 3, name: 'Алексей Кузнецов', email: null },
]

export const customers: ApiCustomer[] = [
  { id: 1, name: 'ООО «Ромашка»', company: 'Ромашка' },
  { id: 2, name: 'ИП Соколов', company: null },
  { id: 3, name: 'АО «Вектор»', company: 'Вектор' },
]

export const categories: ApiCategory[] = [
  { id: 1, name: 'Доставка' },
  { id: 2, name: 'Оплата' },
  { id: 3, name: 'Возврат' },
]

const statuses = ['new', 'in_progress', 'done', 'rejected'] as const
const priorities = ['low', 'medium', 'high'] as const

export const requests: ApiRequest[] = Array.from({ length: 47 }, (_, i) => {
  const id = i + 1
  const user = users[i % users.length]
  const customer = customers[i % customers.length]
  const category = categories[i % categories.length]
  const omitUser = id % 7 === 0
  return {
    id,
    title: `Заявка №${id}: ${['Проблема с доставкой', 'Вопрос по оплате', 'Возврат товара', 'Консультация'][id % 4]}`,
    description: id % 5 === 0 ? null : `Описание проблемы по заявке ${id}.`,
    status: statuses[id % statuses.length],
    priority: id % 6 === 0 ? null : priorities[id % priorities.length],
    createdAt: new Date(Date.now() - id * 3600_000).toISOString(),
    updatedAt: id % 3 === 0 ? null : new Date(Date.now() - id * 1800_000).toISOString(),
    userId: omitUser ? null : user.id,
    customerId: customer.id,
    categoryId: category.id,
    user: omitUser ? null : user,
    customer,
    category,
  }
})