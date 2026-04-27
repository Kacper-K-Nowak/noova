<script setup lang="ts">
import { useUserStore } from '@/store/UserStore';
import { onMounted } from 'vue';

let mifare = '';
let count = 0;

const user = useUserStore();

async function readTag() {
  if ('NDEFReader' in window) {
    const ndef = new NDEFReader();
    try {
      await ndef.scan();
      ndef.onreading = async (event) => {
        mifare = event.serialNumber;
        count++;
        if (count == 1) {
          await user.loginUserByBadge(mifare);
          return;
        }
      };
    } catch (error) {
      console.log(error);
    }
  } else {
    console.log('Web NFC is not supported.');
  }
}

function isNfc() {
  return 'NDEFReader' in window;
}

onMounted(() => {
  readTag();
});
</script>

<template>
  <v-tooltip bottom>
    <template #activator="{ props }">
      <v-btn icon v-bind="props" :color="isNfc() ? 'success' : 'grey'">
        <v-icon class="mdi mdi-nfc" />
      </v-btn>
    </template>
    <span v-t="isNfc() ? 'auth.nfc.on' : 'auth.nfc.notSupported'" />
  </v-tooltip>
</template>
