<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProductStore } from '@/store/ProductStore';
import type { Product } from '@/types/Product';

const route = useRoute();
const router = useRouter();
const store = useProductStore();

const product = ref<Product | undefined>();
const loading = ref(true);
const selectedTab = ref('description');
const selectedImageIndex = ref(0);

onMounted(async () => {
  const id = Number(route.params.id);
  if (isNaN(id)) {
    router.replace('/products');
    return;
  }
  product.value = await store.fetchProductById(id);
  loading.value = false;
  if (!product.value) {
    router.replace('/products');
  }
});
</script>

<template>
  <v-container class="py-8" style="max-width: 1100px">
    <!-- Loading -->
    <div v-if="loading" class="d-flex justify-center py-16">
      <v-progress-circular indeterminate color="primary" size="48" />
    </div>

    <template v-else-if="product">
      <!-- Breadcrumb -->
      <v-breadcrumbs class="px-0 mb-4">
        <v-breadcrumbs-item to="/">Home</v-breadcrumbs-item>
        <v-breadcrumbs-divider>/</v-breadcrumbs-divider>
        <v-breadcrumbs-item to="/products">Products</v-breadcrumbs-item>
        <v-breadcrumbs-divider>/</v-breadcrumbs-divider>
        <v-breadcrumbs-item disabled>{{ product.name }}</v-breadcrumbs-item>
      </v-breadcrumbs>

      <!-- Main product section -->
      <v-row>
        <!-- Gallery -->
        <v-col cols="12" md="7">
          <!-- Main image -->
          <v-card color="surface-light" rounded="lg" elevation="0" class="mb-3 main-image-card">
            <div class="d-flex align-center justify-center" style="height: 380px">
              <v-img :src="product.gallery[selectedImageIndex]" contain class="h-100" height="380" cover />
            </div>
          </v-card>

          <!-- Thumbnails -->
          <v-row dense>
            <v-col v-for="(_, i) in product.gallery" :key="i" cols="3">
              <v-card color="surface-light" rounded="lg" elevation="0" class="thumb-card" @click="selectedImageIndex = i">
                <v-img :src="product.gallery[i]" contain class="h-100" height="80" cover />
              </v-card>
            </v-col>
          </v-row>
        </v-col>

        <!-- Info -->
        <v-col cols="12" md="5">
          <div class="text-caption text-primary text-uppercase mb-1">{{ product.category }}</div>
          <h1 class="text-h4 font-weight-bold mb-3">{{ product.name }}</h1>

          <v-rating :model-value="product.rating" color="primary" density="compact" size="small" readonly class="mb-2" />
          <div class="text-caption text-medium-emphasis mb-4">{{ product.rating }}.0 / 5.0 — Based on 128 reviews</div>

          <div class="text-h5 font-weight-bold text-primary mb-6">{{ product.price }}</div>

          <div class="text-body-1 text-medium-emphasis mb-6">{{ product.description }}</div>

          <v-btn
            color="primary"
            variant="outlined"
            rounded="pill"
            size="large"
            block
            class="text-uppercase"
            @click="router.push('/contact')"
          >
            <v-icon start>mdi-phone-outline</v-icon>
            Request Quote
          </v-btn>
        </v-col>
      </v-row>

      <!-- Tabs: Description / Specs -->
      <v-card color="surface-light" rounded="lg" elevation="0" class="mt-10 detail-tabs-card">
        <v-tabs v-model="selectedTab" color="primary" bg-color="transparent">
          <v-tab value="description">Description</v-tab>
          <v-tab value="specs">Specifications</v-tab>
          <v-tab value="reviews">Reviews</v-tab>
        </v-tabs>

        <v-divider />

        <v-tabs-window v-model="selectedTab">
          <!-- Description -->
          <v-tabs-window-item value="description">
            <div class="pa-6">
              <p class="text-body-1 text-medium-emphasis" style="line-height: 1.8">
                {{ product.longDescription }}
              </p>
            </div>
          </v-tabs-window-item>

          <!-- Specifications -->
          <v-tabs-window-item value="specs">
            <div class="pa-6">
              <v-table density="comfortable" class="bg-transparent">
                <tbody>
                  <tr v-for="spec in product.specs" :key="spec.label">
                    <td class="font-weight-bold text-body-2" style="width: 180px">{{ spec.label }}</td>
                    <td class="text-body-2 text-medium-emphasis">{{ spec.value }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>
          </v-tabs-window-item>

          <!-- Reviews -->
          <v-tabs-window-item value="reviews">
            <div class="pa-6 text-center">
              <v-icon size="48" color="primary" class="mb-3">mdi-message-star-outline</v-icon>
              <div class="text-body-1 text-medium-emphasis">Customer reviews coming soon.</div>
            </div>
          </v-tabs-window-item>
        </v-tabs-window>
      </v-card>
    </template>
  </v-container>
</template>

<style scoped>
.main-image-card {
  border: 1px solid rgba(201, 169, 110, 0.2);
  background: linear-gradient(135deg, rgba(201, 169, 110, 0.08), rgba(30, 80, 180, 0.06));
}

.thumb-card {
  border: 1px solid rgba(201, 169, 110, 0.15);
  cursor: pointer;
  transition: border-color 0.2s;
}

.thumb-card:hover {
  border-color: rgba(201, 169, 110, 0.5);
}

.detail-tabs-card {
  border: 1px solid rgba(201, 169, 110, 0.15);
}

.related-card {
  border: 1px solid rgba(201, 169, 110, 0.15);
  transition:
    border-color 0.3s,
    transform 0.3s;
  cursor: pointer;
  text-decoration: none;
}

.related-card:hover {
  border-color: rgba(201, 169, 110, 0.4);
  transform: translateY(-2px);
}
</style>
