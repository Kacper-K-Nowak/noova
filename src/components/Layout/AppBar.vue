<script setup lang="ts">
import { computed } from 'vue';
import { useTheme } from 'vuetify';
import { changeLanguage } from '@/plugins/i18n';
import userDataDropdown from './UserDataDropdown.vue';
import { useUserStore } from '@/store/UserStore';
import { useRouter } from 'vue-router';
import { inject } from 'vue';
import config from '@/config';
import moro from '/moro.png';

const theme = useTheme();
const userStore = useUserStore();
const router = useRouter();

const languages: Record<'pl' | 'en', { name: string; code: 'pl' | 'en' }> = {
  en: { name: 'English (EN)', code: 'en' },
  pl: { name: 'Polski (PL)', code: 'pl' }
};
const version = import.meta.env.PACKAGE_VERSION;
const toggleNavigationBar = inject<Function>('toggleNavigationBar');

function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark';
}

const fontColor = computed<string>(() => {
  if (userStore.userData?.data.impersonate) return 'white';
  return 'grey-darken-3';
});

const appBarProps = computed<{ image: string } | { class: string }>(() => {
  if (userStore.userData?.data.impersonate) {
    return { image: moro };
  } else if (config.hostUrl.includes('dev')) {
    return { class: 'bg-yellow' };
  } else {
    return { class: 'bg-primaryNavbar' };
  }
});
const helpdeskLink = computed<string>(() => {
  return `${config.hostUrl}/${userStore.userData?.data.department == 16 ? 'hd' : 'helpdesk'}`;
});
</script>
<template>
  <v-app-bar v-bind="appBarProps" absolute>
    <template #prepend>
      <v-icon icon="mdi-format-list-bulleted" @click="toggleNavigationBar!()" />
    </template>
    <template #title>
      <v-app-bar-title
        id="title"
        class="text-h4 font-weight-bold text-center"
        :class="`text-${fontColor}`"
        style="line-height: 4rem"
        @click="router.push('/')"
      />
    </template>
    <template #default>
      <span class="ver" :class="`text-${fontColor}`">Ver: {{ version }}</span>
    </template>
    <template #append>
      <v-btn
        :color="fontColor"
        href="http://intranet/mw/Z%C5%82omowanie/en"
        icon="mdi-help-box-multiple-outline"
        target="_blank"
        variant="text"
      />

      <v-divider class="mx-2" vertical />

      <v-btn :color="fontColor" icon="mdi-theme-light-dark" variant="text" @click="toggleTheme" />

      <v-divider class="mx-2" vertical />

      <v-btn :href="helpdeskLink" class="pa-0 text-subtitle-2"> <v-icon icon="mdi-wrench-outline" />Helpdesk </v-btn>

      <v-divider class="mx-2" vertical />

      <v-menu v-if="userStore.isLoggedIn" :close-on-content-click="false">
        <template #activator="{ props }">
          <v-btn v-bind="props" :color="fontColor" variant="text">
            <v-avatar class="mr-2" :image="userStore.userPhoto" size="small" />
            <span>{{ userStore.userName }}</span>
          </v-btn>
        </template>
        <userDataDropdown />
      </v-menu>
      <v-btn v-else :color="fontColor" variant="text" :text="$t('auth.singup')" />

      <v-divider class="mx-2" vertical />

      <v-menu>
        <template #activator="{ props }">
          <v-btn :color="fontColor" variant="text" icon="mdi-translate" v-bind="props" />
        </template>
        <v-list>
          <v-list-item v-for="(language, index) in languages" :key="index" link>
            <v-list-item-title @click="changeLanguage(language.code)">
              {{ language.name }}
            </v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </template>
  </v-app-bar>
</template>
<style scoped></style>
