import { computed, type ComputedRef } from 'vue'
import { useRoute, useRouter, type LocationQuery } from 'vue-router'
import { TICKETS, type Ticket } from '@/data/tickets'

export const PAGE_SIZE = 10

export type SortKey = 'id' | 'priority'
export type SortDir = 'asc' | 'desc'

export interface TicketViewParams {
  q: string
  sort: SortKey
  dir: SortDir
  page: number
}

export interface TicketView {
  items: Ticket[]
  page: number
  pageCount: number
  total: number
}

const PRIORITY_RANK: Record<Ticket['priority'], number> = { low: 0, medium: 1, high: 2 }

/**
 * Reine Ableitung. Kein Vue, kein Router, kein State.
 * Query rein -> Ausschnitt raus. Genau das ist der Kern, den man testet.
 */
export function deriveTicketView(source: Ticket[], params: TicketViewParams): TicketView {
  const q = params.q.trim().toLowerCase()

  const filtered = q ? source.filter((t) => t.title.toLowerCase().includes(q)) : source

  const sorted = [...filtered].sort((a, b) => {
    const cmp =
      params.sort === 'priority'
        ? PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
        : a.id - b.id
    return params.dir === 'desc' ? -cmp : cmp
  })

  const total = sorted.length
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
  // Seite defensiv in gueltigen Bereich klemmen (URL ist nicht vertrauenswuerdig).
  const page = Math.min(Math.max(1, params.page), pageCount)
  const start = (page - 1) * PAGE_SIZE

  return { items: sorted.slice(start, start + PAGE_SIZE), page, pageCount, total }
}

/**
 * Parst die rohe Router-Query defensiv in getypte Parameter.
 * page=999, sort=quatsch, negative Werte -> saubere Fallbacks.
 */
export function parseQuery(query: LocationQuery): TicketViewParams {
  const raw = (key: string): string => (typeof query[key] === 'string' ? query[key] : '')
  const sort: SortKey = raw('sort') === 'priority' ? 'priority' : 'id'
  const dir: SortDir = raw('dir') === 'desc' ? 'desc' : 'asc'
  const page = Number.parseInt(raw('page'), 10)
  return {
    q: raw('q'),
    sort,
    dir,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  }
}

/**
 * Reaktiver Glue. Haelt KEINEN eigenen View-State.
 * Die Ansicht ist eine reine Funktion von route.query. Schreiben = router.push.
 */
export function useTicketQuery(source: Ticket[] = TICKETS): {
  view: ComputedRef<TicketView>
  params: ComputedRef<TicketViewParams>
  setQuery: (patch: Partial<TicketViewParams>) => void
} {
  const route = useRoute()
  const router = useRouter()

  const params = computed(() => parseQuery(route.query))
  const view = computed(() => deriveTicketView(source, params.value))

  function setQuery(patch: Partial<TicketViewParams>): void {
    const next = { ...params.value, ...patch }
    // Bei jeder Filter-/Sortieraenderung zurueck auf Seite 1, ausser page wird explizit gesetzt.
    if (!('page' in patch)) next.page = 1
    router.push({
      query: {
        ...(next.q ? { q: next.q } : {}),
        ...(next.sort !== 'id' ? { sort: next.sort } : {}),
        ...(next.dir !== 'asc' ? { dir: next.dir } : {}),
        ...(next.page !== 1 ? { page: String(next.page) } : {}),
      },
    })
  }

  return { view, params, setQuery }
}
