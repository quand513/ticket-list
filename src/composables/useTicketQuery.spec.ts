import { describe, it, expect } from 'vitest'
import { deriveTicketView, parseQuery, PAGE_SIZE } from './useTicketQuery'
import type { Ticket } from '@/data/tickets'

const sample: Ticket[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  title: `#${i + 1} - ${i % 2 === 0 ? 'Login' : 'Export'}`,
  status: 'open',
  priority: i % 3 === 0 ? 'high' : 'low',
}))

describe('deriveTicketView (reine Ableitung)', () => {
  it('paginiert auf PAGE_SIZE', () => {
    const v = deriveTicketView(sample, { q: '', sort: 'id', dir: 'asc', page: 1 })
    expect(v.items).toHaveLength(PAGE_SIZE)
    expect(v.total).toBe(25)
    expect(v.pageCount).toBe(3)
    expect(v.items[0].id).toBe(1)
  })

  it('filtert per Textsuche', () => {
    const v = deriveTicketView(sample, { q: 'export', sort: 'id', dir: 'asc', page: 1 })
    expect(v.total).toBe(12)
    expect(v.items.every((t) => t.title.toLowerCase().includes('export'))).toBe(true)
  })

  it('sortiert absteigend nach id', () => {
    const v = deriveTicketView(sample, { q: '', sort: 'id', dir: 'desc', page: 1 })
    expect(v.items[0].id).toBe(25)
  })

  it('klemmt eine zu grosse Seitenzahl in den gueltigen Bereich', () => {
    const v = deriveTicketView(sample, { q: '', sort: 'id', dir: 'asc', page: 999 })
    expect(v.page).toBe(3)
    expect(v.items.at(-1)?.id).toBe(25)
  })

  it('faengt eine leere Filtermenge sauber ab', () => {
    const v = deriveTicketView(sample, { q: 'gibtsnicht', sort: 'id', dir: 'asc', page: 1 })
    expect(v.items).toHaveLength(0)
    expect(v.pageCount).toBe(1)
  })
})

describe('parseQuery (defensives Parsen)', () => {
  it('liefert Defaults bei leerer Query', () => {
    expect(parseQuery({})).toEqual({ q: '', sort: 'id', dir: 'asc', page: 1 })
  })

  it('ignoriert Muell und faellt zurueck', () => {
    expect(parseQuery({ sort: 'quatsch', dir: 'xx', page: '-4' })).toEqual({
      q: '',
      sort: 'id',
      dir: 'asc',
      page: 1,
    })
  })

  it('uebernimmt gueltige Werte', () => {
    expect(parseQuery({ q: 'sync', sort: 'priority', dir: 'desc', page: '2' })).toEqual({
      q: 'sync',
      sort: 'priority',
      dir: 'desc',
      page: 2,
    })
  })
})
