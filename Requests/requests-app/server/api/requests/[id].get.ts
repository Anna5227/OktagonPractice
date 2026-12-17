import { requests } from '../../utils/db'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const q = getQuery(event)

  if (q.simulate === '429') {
    throw createError({ statusCode: 429, statusMessage: 'Too Many Requests' })
  }
  if (q.simulate === '500') {
    throw createError({ statusCode: 500, statusMessage: 'Internal Server Error' })
  }

  const item = requests.find((r) => r.id === id)
  if (!item) {
    throw createError({ statusCode: 404, statusMessage: 'Request not found' })
  }
  return item
})