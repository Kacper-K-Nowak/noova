<script setup lang="ts">
import { useProductStore } from '@/store/ProductStore';
import { storeToRefs } from 'pinia';

const store = useProductStore();
const { carouselItems } = storeToRefs(store);
</script>

<template>
  <v-carousel
    v-if="carouselItems.length"
    height="280"
    hide-delimiter-background
    show-arrows="hover"
    cycle
    :interval="5000"
    delimiter-icon="mdi-circle-small"
    color="primary"
    class="rounded-lg"
    style="border: 1px solid rgba(201, 169, 110, 0.2)"
  >
    <v-carousel-item v-for="item in carouselItems" :key="item.id">
      <v-card color="surface-light" flat class="h-100">
        <v-row no-gutters class="h-100">
          <!-- Image side -->
          <v-col cols="5" class="d-flex align-center justify-center">
            <div class="text-center pa-4">
              <v-icon size="64" color="primary">mdi-headphones</v-icon>
              <div class="text-caption text-medium-emphasis mt-2">Product Image</div>
            </div>
          </v-col>

          <!-- Text side -->
          <v-col cols="7" class="d-flex align-center">
            <div class="pa-6">
              <div class="text-caption text-primary text-uppercase mb-1">{{ item.title }}</div>
              <div class="text-h6 font-weight-bold mb-2">{{ item.subtitle }}</div>
              <div class="text-body-2 text-medium-emphasis mb-4">{{ item.description }}</div>
              <v-btn
                color="primary"
                variant="flat"
                rounded="pill"
                size="small"
                class="text-caption text-uppercase"
              >
                View Details
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-card>
    </v-carousel-item>
  </v-carousel>
</template>
