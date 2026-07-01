<script setup lang="ts">
import { computed } from 'vue'
import { useTicketQuery, type SortKey } from '@/composables/useTicketQuery'

// Die Ansicht haelt KEINEN eigenen State. Alles kommt aus der URL.
const { view, params, setQuery } = useTicketQuery()

// Reiner lokaler Puffer waere hier fuer ein entprelltes Eingabefeld legitim.
// Fuer die Referenz halten wir es simpel und schreiben direkt.
const query = computed({
  get: () => params.value.q,
  set: (q: string) => setQuery({ q }),
})

function sortBy(key: SortKey): void {
  const dir = params.value.sort === key && params.value.dir === 'asc' ? 'desc' : 'asc'
  setQuery({ sort: key, dir })
}
</script>

<template>
  <section>
    <h1>Tickets</h1>

    <input v-model="query" placeholder="Filter..." aria-label="Filter" />
    <button type="button" @click="sortBy('id')">Sort ID</button>
    <button type="button" @click="sortBy('priority')">Sort Prioritaet</button>

    <p>{{ view.total }} Treffer</p>

    <ul>
      <li v-for="t in view.items" :key="t.id">{{ t.title }} - {{ t.status }} - {{ t.priority }}</li>
    </ul>

    <nav aria-label="Pagination">
      <button type="button" :disabled="view.page <= 1" @click="setQuery({ page: view.page - 1 })">
        Zurueck
      </button>
      <span>Seite {{ view.page }} / {{ view.pageCount }}</span>
      <button
        type="button"
        :disabled="view.page >= view.pageCount"
        @click="setQuery({ page: view.page + 1 })"
      >
        Weiter
      </button>
    </nav>
  </section>
</template>
