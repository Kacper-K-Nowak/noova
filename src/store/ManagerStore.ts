import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useManagerStore = defineStore('managerStore', () => {
  const showLoading = ref(0);

  return { showLoading };
});
