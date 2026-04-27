<script lang="ts" setup>
import { usePlantStore } from '@/store/PlantStore';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const plantStore = usePlantStore();

const plantRoute = computed(() => {
  return {
    title: plantStore.plant ? `${plantStore.plant.name} - ${plantStore.plant.shortcut}` : 'Wybierz zakład',
    routeName: 'plant'
  };
});

const tabs = computed(() => [
  {
    title: 'Inne zakładki',
    routeName: 'escalation',
    routeDisabled: false
  },
  {
    title: 'Inne zakładki',
    routeName: 'escalation',
    routeDisabled: false
  },
  {
    title: 'Inne zakładki',
    routeName: 'escalation',
    routeDisabled: true
  },
  {
    title: 'Inne zakładki',
    routeName: 'escalation',
    routeDisabled: true
  }
]);

const isPlantSelected = computed(() => !!plantStore.idSelectedPlant);
</script>
<template>
  <v-row class="bg-navbarColor mb-1" dense no-gutters>
    <v-col id="custom_toolbar" cols="12" class="pa-0">
      <v-toolbar id="custom_toolbar" density="compact" color="navbarColor">
        <v-icon class="ml-5 cursor-pointer" icon="mdi-factory" @click="router.push({ name: plantRoute.routeName })"></v-icon>
        <v-toolbar-title
          class="cursor-pointer"
          @click="router.push({ name: plantRoute.routeName })"
          :text="plantRoute.title"
        ></v-toolbar-title>
        <template v-slot:extension>
          <v-tabs density="compact" color="black" slider-color="black" slim :hide-slider="!isPlantSelected">
            <v-tab
              v-for="tab in tabs"
              :key="`tab_${tab.routeName}`"
              :text="tab.title"
              :disabled="!isPlantSelected || tab.routeDisabled"
            ></v-tab>
          </v-tabs>
        </template>
      </v-toolbar>
    </v-col>
  </v-row>
</template>
<style scoped>
#custom_toolbar .v-toolbar {
  box-shadow:
    0px 3px 1px -2px var(--v-shadow-key-umbra-opacity, rgba(0, 0, 0, 0.2)),
    0px 2px 2px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.14)),
    0px 1px 5px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.12));
  overflow-x: auto;
  z-index: 1;

  transition-duration: 0.2s;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
