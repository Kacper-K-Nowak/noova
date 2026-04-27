<script lang="ts" setup>
import { useManagerStore } from '@/store/ManagerStore';
import { computed } from 'vue';
const managerStore = useManagerStore();

const showLoading = computed<boolean>({
  get() {
    return managerStore.showLoading != 0;
  },
  set() {}
});
</script>
<template>
  <teleport to="body">
    <v-overlay id="loading" v-model="showLoading" class="d-flex flex-column align-center justify-center" persistent>
      <v-progress-circular indeterminate size="64" width="12" color="success" />
    </v-overlay>
  </teleport>
</template>
<style>
#loading .v-overlay__content {
  display: flex;
  flex-direction: column;
}
</style>
