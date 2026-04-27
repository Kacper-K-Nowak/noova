<script setup lang="ts">
import { onMounted } from 'vue';
import { useProductStore } from '@/store/ProductStore';
import { storeToRefs } from 'pinia';
import ProductCard from '@/components/Home/ProductCard.vue';

const store = useProductStore();
const { products, loading } = storeToRefs(store);

onMounted(async () => {
  if (!products.value.length) await store.fetchProducts();
});
</script>

<template>
  <v-container class="py-8" style="max-width: 1100px">
    <h1 class="text-h3 text-center font-weight-light text-primary mb-2">Our Products</h1>
    <p class="text-body-1 text-center text-medium-emphasis mb-10" style="max-width: 600px; margin: 0 auto">
      Explore our full range of skylight simulation panels, from single panels to large-scale commercial systems.
    </p>

    <div v-if="loading" class="d-flex justify-center py-16">
      <v-progress-circular indeterminate color="primary" size="48" />
    </div>

    <v-row v-else>
      <v-col v-for="product in products" :key="product.id" cols="12" sm="6" md="4">
        <router-link :to="`/products/${product.id}`" class="text-decoration-none">
          <ProductCard :product="product" />
        </router-link>
      </v-col>
    </v-row>
  </v-container>
</template>
