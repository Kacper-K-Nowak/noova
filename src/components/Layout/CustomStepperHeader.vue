<script lang="ts" setup>
import { usePlantStore } from '@/store/PlantStore';
import { useTitle } from '@vueuse/core';
import { computed, ref, watch } from 'vue';
import { type RouteLocationNormalizedLoaded, useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();
const plantStore = usePlantStore();
const title = useTitle();

const steps = computed(() => [
  {
    key: 1,
    title: plantStore.plant ? `${plantStore.plant.name} - ${plantStore.plant.shortcut}` : 'Wybierz zakład',
    routeName: 'plant',
    routeDisabled: false
  },
  {
    key: 2,
    title: 'Wprowadź zmiany',
    routeName: 'escalation',
    routeDisabled: true
  }
]);

const step = ref(1);

matchURLWithStep(route);
function matchURLWithStep(route: RouteLocationNormalizedLoaded): void {
  const currentStepFromUrl = steps.value.find((s) => s.routeName == route.name);
  step.value = currentStepFromUrl?.key ?? 0;
  title.value = `Andon Escalation - ${(currentStepFromUrl?.routeName ?? '').charAt(0).toUpperCase() + currentStepFromUrl?.routeName.slice(1)}`;
}
watch(route, matchURLWithStep);

function goToStep(s: (typeof steps.value)[0]): void {
  step.value = s.key;
  router.push({ name: s.routeName });
}
function disableButton(s: (typeof steps.value)[0]): boolean {
  return step.value < s.key || s.routeDisabled;
}
</script>
<template>
  <v-row class="bg-navbarColor mb-1" dense no-gutters>
    <v-col cols="12" class="pa-0">
      <div class="v-stepper-header">
        <template v-for="s in steps" :key="s.key">
          <button :data-selected="s.key === step" :disabled="disableButton(s)" class="v-stepper-item" @click="goToStep(s)">
            <v-avatar class="v-stepper-item__avatar" color="black" size="x-small">
              <template v-if="s.key < step">
                <v-icon icon="mdi-check" />
              </template>
              <template v-else>
                {{ s.key }}
              </template>
            </v-avatar>
            <div class="v-stepper-item__title">{{ s.title }}</div>
          </button>
          <v-divider v-if="s.key < steps.length" />
        </template>
      </div>
    </v-col>
  </v-row>
</template>
<style scoped>
.v-stepper-item__title {
  line-height: 1;
}
.v-stepper-header {
  box-shadow:
    0px 3px 1px -2px var(--v-shadow-key-umbra-opacity, rgba(0, 0, 0, 0.2)),
    0px 2px 2px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.14)),
    0px 1px 5px 0px var(--v-shadow-key-penumbra-opacity, rgba(0, 0, 0, 0.12));
  align-items: center;
  display: flex;
  position: relative;
  overflow-x: auto;
  justify-content: space-between;
  z-index: 1;
}
.v-stepper-header .v-divider {
  margin: 0 -16px;
}
.v-stepper-item {
  align-items: center;
  align-self: stretch;
  display: inline-flex;
  flex: none;
  opacity: var(--v-medium-emphasis-opacity);
  padding: 1.5rem;
  transition-duration: 0.2s;
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.v-stepper-item__avatar.v-avatar .v-icon {
  font-size: 0.875rem;
}
.v-stepper-item__avatar.v-avatar {
  background: rgba(var(--v-theme-surface-variant), var(--v-medium-emphasis-opacity));
  color: rgb(var(--v-theme-on-surface-variant));
  font-size: 0.75rem;
  margin-inline-end: 8px;
}

button[data-selected='false'],
button:disabled {
  opacity: var(--v-disabled-opacity);
}
button[data-selected='true'],
button:not(:disabled) {
  opacity: 0.8;
}
</style>
