<script setup lang="ts">
import { useUserStore } from '@/store/UserStore';
import { computed, onMounted, onUnmounted, ref } from 'vue';

const userStore = useUserStore();

let port: SerialPort | null = null;
let reader: ReadableStreamDefaultReader | null = null;
const navigator: Navigator = window.navigator;

const serialState = ref<'connected' | 'warning' | 'error'>('warning');

const connectionProps = computed(() => {
  if (serialState.value == 'connected')
    return {
      color: 'success',
      text: 'Poprawnie skonfigurowany czytnik'
    };
  else if (serialState.value == 'warning')
    return {
      color: 'warning',
      text: 'Nie skonfigurowany czytnik. Kliknij tutaj!'
    };
  else;
  return {
    color: 'error',
    text: 'Błąd konfiruacji czytnika. Kliknij tutaj!'
  };
});

async function connectSerial() {
  try {
    if (!navigator.serial) return;

    const portArr = await navigator.serial.getPorts();
    if (portArr.length > 0) {
      port = portArr[0];
      await port.open({ baudRate: 9600 });
      serialState.value = 'connected';
      startListening();
    } else {
      serialState.value = 'warning';
    }
  } catch (error) {
    serialState.value = 'error';
    console.log('Serialport Error (connect): ' + error);
  }
}

let keepReading = true;
async function startListening() {
  keepReading = true;
  if (!port || !port.readable) return;

  while (port.readable && keepReading) {
    reader = port.readable.getReader();
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const result = new TextDecoder().decode(value);
        await onData(result);
      }
    } catch (error) {
      console.log('Serialport Error (reading): ' + error);
    } finally {
      reader.releaseLock();
    }
  }
  await port.close();
}

async function chooseSerialPort() {
  const filter = { usbVendorId: 0x04d8 };
  try {
    await disconnect();
    port = await navigator.serial.requestPort({ filters: [filter] });
    connectSerial();
  } catch (error) {
    console.log('Serialport Error (requestPort): ' + error);
  }
}
const separator = /\r\n|\r|\n/;
let lineBuffer: string = '';

async function onData(data: string) {
  data = lineBuffer + data;

  const lines = data.split(separator);
  const length = lines.length - 1;

  lineBuffer = lines[length] || '';

  for (let i = 0; i < length; i++) {
    if (!lines[i].length) return;
    console.log('Serialport Data (received):', lines[i]);
    const error = await userStore.loginUserByBadge(lines[i]);
    if (error) console.log('Serialport Error (bad data): ' + error);
  }
}

async function disconnect() {
  try {
    serialState.value = 'warning';
    keepReading = false;
    await reader?.cancel();
  } catch (error) {
    console.log('Serialport Error (disconnect): ' + error);
  }
}

onMounted(connectSerial);
onUnmounted(async () => {
  await disconnect();
});
</script>

<template>
  <v-btn v-tooltip="connectionProps.text" icon :color="connectionProps.color" @click="chooseSerialPort">
    <v-icon class="mdi mdi-serial-port"></v-icon>
  </v-btn>
</template>
