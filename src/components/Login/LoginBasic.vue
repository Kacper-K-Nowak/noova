<script setup lang="ts">
import { ref } from 'vue';
import { useUserStore } from '@/store/UserStore';

const login = ref('');
const password = ref('');
const user = useUserStore();

async function loginUser() {
  await user.loginUser({ login: login.value, password: password.value });
}
</script>

<template>
  <v-form class="text-center" @submit.prevent="loginUser">
    <v-text-field v-model="login" autocomplete="username" class="ma-4" :placeholder="$t('auth.login')" />
    <v-text-field v-model="password" autocomplete="current-password" class="ma-4" type="password" :placeholder="$t('auth.password')" />
    <v-btn color="green-darken-1" type="submit" :disabled="login.length < 1 || password.length < 1">
      {{ $t('auth.login') }}
    </v-btn>
  </v-form>
</template>
