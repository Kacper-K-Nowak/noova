import { get } from '@/lib/fetch';
import type { Plant } from '@/lib/interfaces/Plant';
import { errorAlert } from '@/lib/utils/alerts';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const usePlantStore = defineStore('Plant', () => {
  const idSelectedPlant = ref<number | null>(null);
  const plants = ref<Plant[]>([]);

  const plant = computed(() => {
    return plants.value.find((p) => p.id == idSelectedPlant.value) ?? null;
  });

  getPlants();
  async function getPlants(): Promise<void> {
    get<Plant[]>('/MP05/AndonEscalation/getPlants')
      .then((response) => (plants.value = response))
      .catch((error) => errorAlert(error));
  }

  return { idSelectedPlant, plant, plants };
});
