<script setup lang="ts">
import { TICKETS } from '@/data/tickets'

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
