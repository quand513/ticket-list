export interface Ticket {
  id: number
  title: string
  status: 'open' | 'in_progress' | 'closed'
  priority: 'low' | 'medium' | 'high'
}

const STATUSES = ['open', 'in_progress', 'closed'] as const
const PRIORITIES = ['low', 'medium', 'high'] as const
const AREAS = ['Login', 'Export', 'Sync', 'Billing', 'Search']

// 47 Einträge -> Pagination ist mehrseitig und nicht trivial.
export const TICKETS: Ticket[] = Array.from({ length: 47 }, (_, i) => ({
  id: i + 1,
  title: `#${i + 1} - ${AREAS[i % AREAS.length]}`,
  status: STATUSES[i % 3],
  priority: PRIORITIES[i % 3],
}))
