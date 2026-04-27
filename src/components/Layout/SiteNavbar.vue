<script setup lang="ts">
import { useDisplay } from 'vuetify';

const { mobile } = useDisplay();

const navLinks = [
  { title: 'Products', to: '/products' },
  { title: 'Solutions', to: '/solutions' },
  { title: 'Technology', to: '/technology' },
  { title: 'About Us', to: '/about' },
  { title: 'Contact', to: '/contact' }
];

const drawer = defineModel<boolean>('drawer', { default: false });
</script>

<template>
  <v-app-bar flat color="background" :height="72" class="px-4">
    <router-link to="/" class="text-decoration-none">
      <span class="text-h5 font-weight-light text-primary tracking-widest noova-logo">
        noova
      </span>
    </router-link>

    <v-spacer />

    <template v-if="!mobile">
      <v-btn
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        variant="text"
        class="text-caption text-uppercase mx-1 nav-link"
      >
        {{ link.title }}
      </v-btn>

      <v-btn
        color="primary"
        variant="flat"
        rounded="pill"
        class="ml-4 text-caption text-uppercase font-weight-bold"
        to="/products"
      >
        Shop Now
      </v-btn>
    </template>

    <v-app-bar-nav-icon
      v-if="mobile"
      @click="drawer = !drawer"
      color="primary"
    />
  </v-app-bar>

  <!-- Mobile drawer -->
  <v-navigation-drawer v-model="drawer" temporary location="right" color="background">
    <v-list nav>
      <v-list-item
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        :title="link.title"
        @click="drawer = false"
      />
      <v-list-item to="/products" @click="drawer = false">
        <v-btn color="primary" variant="flat" rounded="pill" block class="text-caption text-uppercase">
          Shop Now
        </v-btn>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
.noova-logo {
  font-family: 'Roboto', sans-serif;
  letter-spacing: 0.35em;
}

.nav-link {
  letter-spacing: 0.08em;
  opacity: 0.8;
}

.nav-link:hover {
  opacity: 1;
}
</style>
