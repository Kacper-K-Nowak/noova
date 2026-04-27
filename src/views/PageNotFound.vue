<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
</script>
<template>
  <v-container fluid>
    <v-empty-state
      headline="Whoops, 404"
      title="Strona nie znaleziona"
      text="Strona, która szukasz niestety nie istnieje"
      image="https://vuetifyjs.b-cdn.net/docs/images/logos/v.png"
      action-text="Wróc na Stronę Główna"
      @click:action="router.push('/')"
    />
  </v-container>
</template>
