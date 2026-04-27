<script lang="ts" setup>
import { type Ref, computed, inject, onMounted, ref, watch } from 'vue';
import NavigationBarItem from './NavigationBarItem.vue';
import { useDebounce } from '@vueuse/core';
import { useUserStore } from '@/store/UserStore';
import config from '@/config';
import { errorAlert } from '@/lib/utils/alerts';
import { userFetch } from '@/lib/fetch';
import NidecLogoTransparent from '/NidecLogoTransparent.png';
import NidecLogoSmall from '/NidecLogoSmall.png';

type searchNavigationType = {
  searchedItems: Menu;
  searchedGroups: string[];
};
const userStore = useUserStore();

const railNavigationBar = inject<Ref<boolean>>('railNavigationBar');
const showNavigationBar = inject<Ref<boolean>>('showNavigationBar');

const items = ref<Menu | null>(null);
const searchWord = ref('');
const searchNavigation = useDebounce(searchWord, 750, { maxWait: 5000 });

const computedSearchNavigation = computed<searchNavigationType>(() => {
  const filteredItems: Menu = {};
  const filteredGroups: string[] = [];
  /** Jeśli nic nie szukamy, to chcemy aby grupy były zamknięte */
  if (items.value != null) {
    if (searchNavigation.value == '') {
      return { searchedItems: items.value, searchedGroups: [] };
    }

    for (const key in items.value) {
      if (key in items.value) {
        const menuItem = items.value[key];
        if (key.toLowerCase().includes(searchNavigation.value.toLowerCase())) {
          filteredItems[key] = menuItem;
          filteredGroups.push(key);
        } else if (menuItem.children) {
          const filteredChildren: Record<string, MenuItem> = {};
          for (const childKey in menuItem.children) {
            if (childKey in menuItem.children && childKey.toLowerCase().includes(searchNavigation.value.toLowerCase())) {
              filteredChildren[childKey] = menuItem.children[childKey];
              filteredGroups.push(key);
            }
          }
          if (Object.keys(filteredChildren).length > 0) {
            const menuItemCopy = { ...menuItem };
            menuItemCopy.children = filteredChildren;
            filteredItems[key] = menuItemCopy;
          }
        }
      }
    }
  }

  return { searchedItems: filteredItems, searchedGroups: filteredGroups };
});

const imageLogoProps = computed<{ class: string; src: string; height: string }>(() => {
  const props: { class: string; src: string; height: string } = { class: '', src: '', height: '0' };
  if (userStore.userData?.data.impersonate) {
    props.class = 'moro';
  } else if (config.hostUrl.includes('dev')) {
    props.class = 'bg-yellow';
  } else {
    props.class = 'bg-primaryNavbar';
  }
  if (!railNavigationBar?.value) {
    props.src = NidecLogoTransparent;
    props.height = '64';
  } else {
    props.src = NidecLogoSmall;
    props.height = '64';
  }
  return props;
});

function getRoutes(): Promise<Menu> {
  return userFetch<Menu>('/General/getRoutes');
}

watch(() => userStore.userData, getRoutes);

onMounted(() => {
  getRoutes()
    .then((menu) => (items.value = menu))
    .catch((error) => errorAlert(error));
});
</script>
<template>
  <v-navigation-drawer
    v-model="showNavigationBar"
    id="nav_bar"
    color="primaryNavbar"
    width="230"
    :rail="railNavigationBar"
    :class="{ white_space: !railNavigationBar }"
  >
    <template v-slot:prepend>
      <v-img v-bind="imageLogoProps" />
      <v-divider />
    </template>
    <v-text-field
      v-if="!railNavigationBar"
      v-model="searchWord"
      class="mx-2 mt-2"
      placeholder="Szukaj"
      append-inner-icon="mdi-magnify"
      hide-details
      density="compact"
    ></v-text-field>
    <v-list density="compact" open-strategy="single" :opened="computedSearchNavigation.searchedGroups">
      <v-list-subheader v-if="!railNavigationBar">MENU</v-list-subheader>

      <template v-for="(groupItem, groupName, groupIdx) in computedSearchNavigation.searchedItems" :key="groupIdx">
        <navigation-bar-item :groupAttrs="groupItem" :groupName="groupName" />
      </template>
    </v-list>
  </v-navigation-drawer>
</template>
<style>
/** Usunięcia scroll bara */
#nav_bar div.v-navigation-drawer__content::-webkit-scrollbar {
  display: none;
}
/**Ustawienie wysokości wiersza na 32px */
#nav_bar.white_space div.v-list-item:not(.v-list-group__header),
#nav_bar a.v-list-item--link {
  height: 24px !important;
  min-height: initial;
}
#nav_bar.white_space div.v-list-item__content {
  margin-left: -1rem !important;
}
#nav_bar .v-list-group__header .v-list-item__append div.v-list-item__spacer {
  display: none;
}
#nav_bar .v-list-item--density-compact.v-list-item--one-line {
  min-height: initial;
}
/** Ustawienie tekstu w wierszach */
#nav_bar.white_space div.v-list-item-title,
#nav_bar.white_space div.v-list div.v-list-item {
  white-space: normal !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  line-height: initial !important;
  transition: font-size 0.2s linear;
}
/** Płynne przejscie rozmiaru czcionki na większą */
#nav_bar:not(.white_space) div.v-list-item-title,
#nav_bar:not(.white_space) div.v-list div.v-list-item {
  transition: font-size 0.5s linear;
}
/** Ustawienie przyciemnienia dla wierszy podrzędnych */
#nav_bar.white_space div.v-list-group--open a.v-list-item:not(.v-list-item--active) {
  opacity: 0.75;
}
/** Moro tło pod logiem Nideca, gdy się podszywamy */
#nav_bar .moro {
  background-image: url('/moro.png');
}
#nav_bar .v-list-item--density-compact:not(.v-list-item--nav).v-list-item--one-line {
  padding-inline-end: 0 !important;
}
</style>
