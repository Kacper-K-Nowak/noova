<script setup lang="ts">
import { useUserStore } from '@/store/UserStore';
import LoginBasic from '@/components/Login/LoginBasic.vue';
import LoginNfc from '@/components/Login/LoginNfc.vue';
import LoginSerial from '@/components/Login/LoginSerial.vue';
import { ref } from 'vue';

const user = useUserStore();
const show = ref(true);
</script>

<template>
  <v-dialog v-model="show" persistent min-width="300px" max-width="500px">
    <v-card>
      <v-toolbar>
        <v-toolbar-title class="text-h6 pl-0">
          {{ $t('auth.title') }}
        </v-toolbar-title>
        <template #append>
          <login-nfc />
          <login-serial :is-hidden="user.isLoggedIn" />
        </template>
      </v-toolbar>
      <login-basic />
      <v-card-text class="pa-0 text-center">
        <v-icon size="300" icon="mdi-badge-account-horizontal-outline" />
      </v-card-text>
      <v-card-subtitle class="text-center">
        {{ $t('auth.badge.title') }}
      </v-card-subtitle>
    </v-card>
  </v-dialog>
</template>
