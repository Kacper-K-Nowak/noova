<script lang="ts" setup>
import config from '@/config';
import { type Ref, computed, inject } from 'vue';

const props = defineProps<{
  groupAttrs: MenuItem;
  groupName: string;
}>();
const railNavigationBar = inject<Ref<boolean>>('railNavigationBar');
const hasChildren = computed<boolean>(() => {
  const { children } = props.groupAttrs;
  return children !== undefined && Object.keys(children).length > 0;
});
const menuTitle = computed<string>(() => {
  return props.groupName;
});

function openRoute(routeUrl: string): void {
  window.open(routeUrl.includes('http') ? routeUrl : config.hostUrl + routeUrl);
}
</script>
<template>
  <template v-if="!hasChildren">
    <v-list-item :class="groupAttrs.class" link @click="openRoute(groupAttrs.url)">
      <template v-slot:prepend>
        <v-icon size="small" :icon="groupAttrs.icon" />
      </template>
      <v-list-item-title v-if="!railNavigationBar">{{ menuTitle }} </v-list-item-title>
      <v-tooltip activator="parent" :text="menuTitle" />
    </v-list-item>
  </template>
  <template v-else>
    <v-list-group activeClass="bg-nidecGreen" fluid :value="groupName">
      <template v-slot:activator="{ props }">
        <v-list-item activeClass="bg-nidecGreen" v-bind="props">
          <template v-slot:prepend>
            <v-icon size="default" :icon="groupAttrs.icon" />
          </template>
          <v-list-item-title v-if="!railNavigationBar">{{ menuTitle }}</v-list-item-title>
          <v-tooltip activator="parent" :text="menuTitle" />
        </v-list-item>
      </template>
      <navigation-bar-item
        v-for="(childAttrs, childName, childIdx) in groupAttrs.children"
        :groupName="childName"
        :groupAttrs="childAttrs"
        :key="childIdx"
      />
    </v-list-group>
  </template>
</template>
<style scoped>
/** Class for bottom margin in navigation bar */
.menu-item-margin-bottom {
  margin-bottom: 1.5rem;
}
</style>
