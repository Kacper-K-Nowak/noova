<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useProductStore } from '@/store/ProductStore';
import { storeToRefs } from 'pinia';
import HeroCard from '@/components/Home/HeroCard.vue';
import ProductCard from '@/components/Home/ProductCard.vue';
import BottomCarousel from '@/components/Home/BottomCarousel.vue';

const store = useProductStore();
const { products, loading } = storeToRefs(store);

const featuredProduct = computed(() => products.value.find((p) => p.featured));
const gridProducts = computed(() => products.value.filter((p) => !p.featured));

onMounted(async () => {
  await Promise.all([store.fetchProducts(), store.fetchCarouselItems()]);
});
</script>

<template>
  <v-container class="py-8" style="max-width: 1100px">
    <!-- Page Title -->
    <h1 class="text-h3 text-center font-weight-light text-primary mb-8">Skylight lamps</h1>

    <!-- Loading -->
    <div v-if="loading" class="d-flex justify-center py-16">
      <v-progress-circular indeterminate color="primary" size="48" />
    </div>

    <template v-else>
      <!-- Hero / Featured product -->
      <HeroCard v-if="featuredProduct" :product="featuredProduct" class="mb-8" />

      <!-- Product grid — first row: 3 images preview + 2 product cards -->
      <v-row class="mb-4">
        <!-- Image strip (3 thumbnails) -->
        <v-col cols="12">
          <v-card color="surface-light" rounded="lg" elevation="0" class="pa-2" style="border: 1px solid rgba(201, 169, 110, 0.15)">
            <v-row no-gutters>
              <v-col v-for="i in 3" :key="i" cols="4" class="pa-1">
                <div
                  class="d-flex align-center justify-center rounded"
                  style="height: 140px; background: linear-gradient(135deg, rgba(201,169,110,0.06), rgba(30,80,180,0.04))"
                >
                  <v-icon size="40" color="primary">mdi-image-outline</v-icon>
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>

      <!-- Product cards grid -->
      <v-row>
        <v-col
          v-for="product in gridProducts"
          :key="product.id"
          cols="12"
          sm="6"
        >
          <ProductCard :product="product" />
        </v-col>
      </v-row>

      <!-- Bottom carousel -->
      <div class="mt-10">
        <BottomCarousel />
      </div>
    </template>
  </v-container>
</template>
