<script setup lang="ts">
import { TICKETS } from '@/data/tickets'

// STARTPUNKT.
// Aktuell wird die volle, unveränderte Liste gerendert.
// Deine Aufgabe steht in der README. Wie du das strukturierst, ist deine Entscheidung.
const tickets = TICKETS
</script>

<template>
  <section>
    <h1>Tickets</h1>
    <ul>
      <li v-for="t in tickets" :key="t.id">{{ t.title }} - {{ t.status }} - {{ t.priority }}</li>
    </ul>
  </section>
</template>
