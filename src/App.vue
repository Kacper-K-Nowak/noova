<script setup lang="ts">
import SiteNavbar from '@/components/Layout/SiteNavbar.vue';
import SiteFooter from '@/components/Layout/SiteFooter.vue';
import { ref } from 'vue';

const drawer = ref(false);
</script>

<template>
  <v-app>
    <SiteNavbar v-model:drawer="drawer" />
    <v-main>
      <router-view />
      <SiteFooter />
    </v-main>
  </v-app>
</template>

<style>
html {
  overflow-y: auto !important;
  font-size: 16px !important;
}
.swal2-container {
  z-index: 9999;
}
</style>
