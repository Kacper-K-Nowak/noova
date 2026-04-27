<script setup lang="ts">
import type { Product } from '@/types/Product';

defineProps<{
  product: Product;
}>();
</script>

<template>
  <v-card
    color="surface-light"
    rounded="lg"
    class="product-card h-100 d-flex flex-column"
    elevation="0"
  >
    <!-- Image placeholder -->
    <div class="image-placeholder d-flex align-center justify-center" :style="{ height: '200px' }">
      <v-icon size="64" color="primary" class="placeholder-icon">mdi-image-outline</v-icon>
      <span class="text-caption text-medium-emphasis ml-2">Product Image</span>
    </div>

    <v-card-text class="d-flex flex-column flex-grow-1 pa-4">
      <!-- Rating -->
      <v-rating
        :model-value="product.rating"
        color="primary"
        density="compact"
        size="x-small"
        readonly
        class="mb-1"
      />

      <!-- Title -->
      <div class="text-subtitle-1 font-weight-bold mb-1">{{ product.name }}</div>

      <!-- Description -->
      <div class="text-body-2 text-medium-emphasis mb-4">{{ product.description }}</div>

      <v-spacer />

      <!-- CTA -->
      <v-btn
        color="primary"
        variant="outlined"
        rounded="pill"
        size="small"
        class="text-caption text-uppercase align-self-start"
        :to="`/products/${product.id}`"
      >
        View Details
      </v-btn>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.product-card {
  border: 1px solid rgba(201, 169, 110, 0.15);
  transition: border-color 0.3s, transform 0.3s;
}

.product-card:hover {
  border-color: rgba(201, 169, 110, 0.4);
  transform: translateY(-2px);
}

.image-placeholder {
  background: linear-gradient(135deg, rgba(201, 169, 110, 0.08), rgba(201, 169, 110, 0.02));
  border-bottom: 1px solid rgba(201, 169, 110, 0.1);
}
</style>
