<script setup lang="ts">
import type { Product } from '@/types/Product';

defineProps<{
  product: Product;
}>();
</script>

<template>
  <v-card color="surface-light" rounded="lg" class="hero-card overflow-hidden" elevation="0">
    <v-row no-gutters>
      <!-- Image side -->
      <v-col cols="12" md="6">
        <div class="hero-image-placeholder d-flex align-center justify-center" style="min-height: 320px">
          <div class="text-center">
            <v-icon size="80" color="primary" class="mb-2">mdi-weather-sunny</v-icon>
            <div class="text-caption text-medium-emphasis">Featured Product Image</div>
          </div>
        </div>
      </v-col>

      <!-- Info side -->
      <v-col cols="12" md="6" class="d-flex align-center">
        <v-card-text class="pa-8">
          <div class="text-caption text-primary text-uppercase mb-2">{{ product.category }}</div>
          <div class="text-h5 font-weight-bold mb-3">{{ product.name }}</div>
          <v-rating
            :model-value="product.rating"
            color="primary"
            density="compact"
            size="small"
            readonly
            class="mb-3"
          />
          <div class="text-body-1 text-medium-emphasis mb-6">{{ product.description }}</div>
          <v-btn
            color="primary"
            variant="outlined"
            rounded="pill"
            class="text-caption text-uppercase"
            :to="`/products/${product.id}`"
          >
            View Details
          </v-btn>
        </v-card-text>
      </v-col>
    </v-row>
  </v-card>
</template>

<style scoped>
.hero-card {
  border: 1px solid rgba(201, 169, 110, 0.2);
}

.hero-image-placeholder {
  background: linear-gradient(135deg, rgba(201, 169, 110, 0.1), rgba(30, 80, 180, 0.08));
}
</style>
