<script lang="ts" setup>
import { errorAlert } from '@/lib/utils/alerts';
import { useUserStore } from '@/store/UserStore';
import { ref, computed } from 'vue';

const user = useUserStore();

const showUserData = ref(false);
const newIdentity = ref<number | null>(null);

const changeIdentityPermission = computed<boolean>(() => {
  return !!(user.userData?.data.department == 16 || user.userData?.data.impersonate);
});

function toggleUserData(): void {
  showUserData.value = !showUserData.value;
}
async function userChangeIdentity(): Promise<void> {
  if (newIdentity.value) await user.changeIdentity(newIdentity.value);
  else if (user.userData?.data.impersonate) await user.changeIdentity(user.userData.data.id);
  else errorAlert('Podaj poprawny id!');
  newIdentity.value = null;
}

async function userLogout(): Promise<void> {
  await user.logoutSession();
}
</script>
<template>
  <transition name="toggleDivider">
    <v-sheet width="360">
      <v-list>
        <v-list-item :prepend-avatar="user.userPhoto" :title="user.userName" :subtitle="user.userData?.data.mail">
          <template v-slot:append>
            <v-btn size="small" variant="text" icon="mdi-menu-down" @click="toggleUserData" />
          </template>
        </v-list-item>
      </v-list>

      <v-divider />

      <v-expand-transition>
        <v-list v-if="showUserData" :lines="false" density="compact" nav>
          <v-list-item color="primary" denisty="compat">
            <template v-slot:prepend>
              <v-icon icon="mdi-email-outline" />
            </template>
            <v-list-item-title class="text-body-2"> {{ user.userData?.data.mail }}</v-list-item-title>
          </v-list-item>
          <v-list-item color="primary">
            <template v-slot:prepend>
              <v-icon icon="mdi-factory" />
            </template>
            <v-list-item-title class="text-body-2"> {{ user.userData?.data.organization }}</v-list-item-title>
          </v-list-item>
          <v-list-item color="primary">
            <template v-slot:prepend>
              <v-icon icon="mdi-account-tie" />
            </template>
            <v-list-item-title class="text-body-2"> {{ user.userData?.data.position }}</v-list-item-title>
          </v-list-item>
          <v-list-item v-if="changeIdentityPermission" color="primary">
            <template v-slot:prepend>
              <v-icon icon="mdi-incognito" />
            </template>
            <v-list-item-action class="text-body-2">
              <v-text-field
                v-if="!user.userData?.data.impersonate"
                style="max-width: 150px !important"
                v-model.number="newIdentity"
                density="compact"
                hide-details
                type="number"
              />
              <v-btn class="ml-2" variant="outlined" @click="userChangeIdentity">{{
                user.userData?.data.impersonate ? 'Wyłącz kamuflaż' : 'Podszyj się'
              }}</v-btn>
            </v-list-item-action>
          </v-list-item>
          <v-divider />
          <v-list-item color="primary">
            <v-list-item-action class="text-body-2">
              <v-btn block variant="elevated" color="green-darken-1" @click="userLogout" :text="$t('auth.logout')" />
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </v-expand-transition>
    </v-sheet>
  </transition>
</template>
<style>
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.toggleDivider {
  /* transition: all 10s cubic-bezier(0.075, 0.82, 0.165, 1); */
}
</style>
