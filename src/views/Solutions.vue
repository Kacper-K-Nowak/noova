<template>
  <v-container class="py-8" style="max-width: 1100px">
    <h1 class="text-h3 text-center font-weight-light text-primary mb-2">Solutions</h1>
    <p class="text-body-1 text-center text-medium-emphasis mb-10" style="max-width: 600px; margin: 0 auto">
      Tailored skylight solutions for every environment — from office buildings to healthcare facilities.
    </p>

    <!-- Solution cards -->
    <v-row>
      <v-col v-for="solution in solutions" :key="solution.title" cols="12" md="4">
        <v-card color="surface-light" rounded="lg" elevation="0" class="h-100 solution-card pa-6">
          <div class="d-flex align-center justify-center mb-4" style="height: 120px; background: linear-gradient(135deg, rgba(201,169,110,0.08), rgba(30,80,180,0.04)); border-radius: 12px">
            <v-icon size="56" color="primary">{{ solution.icon }}</v-icon>
          </div>
          <div class="text-h6 font-weight-bold mb-2">{{ solution.title }}</div>
          <div class="text-body-2 text-medium-emphasis mb-4">{{ solution.description }}</div>
          <v-chip v-for="tag in solution.tags" :key="tag" size="small" color="primary" variant="outlined" class="mr-1 mb-1">
            {{ tag }}
          </v-chip>
        </v-card>
      </v-col>
    </v-row>

    <!-- CTA -->
    <v-card color="surface-light" rounded="lg" elevation="0" class="mt-12 pa-8 text-center" style="border: 1px solid rgba(201,169,110,0.2)">
      <div class="text-h5 font-weight-bold mb-2">Need a custom solution?</div>
      <p class="text-body-1 text-medium-emphasis mb-6">Our team of lighting engineers will design the perfect system for your space.</p>
      <v-btn color="primary" variant="flat" rounded="pill" size="large" to="/contact" class="text-uppercase">
        Get in Touch
      </v-btn>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
const solutions = [
  {
    title: 'Corporate Offices',
    icon: 'mdi-domain',
    description: 'Boost productivity and well-being with circadian-aware skylight panels that integrate directly into standard office ceiling grids.',
    tags: ['Circadian', 'T-Grid', 'DALI']
  },
  {
    title: 'Healthcare & Wellness',
    icon: 'mdi-hospital-building',
    description: 'Create calming healing environments for patients with our HCL-certified panels approved for clinical use.',
    tags: ['HCL', 'Antibacterial', 'Dimmable']
  },
  {
    title: 'Hospitality & Retail',
    icon: 'mdi-store-outline',
    description: 'Elevate guest experiences with dramatic sky canvases for lobbies, spas, dining areas, and retail showrooms.',
    tags: ['DMX', 'Scenic Modes', 'Custom Sizes']
  },
  {
    title: 'Residential',
    icon: 'mdi-home-outline',
    description: 'Bring natural daylight into basements, bathrooms, and windowless rooms with our compact home panels.',
    tags: ['Wi-Fi', 'App Control', 'Voice']
  },
  {
    title: 'Education',
    icon: 'mdi-school-outline',
    description: 'Studies show daylight-quality lighting improves student focus by 20%. Outfit classrooms with dynamic sky panels.',
    tags: ['Tunable White', 'Quiet', 'Low Glare']
  },
  {
    title: 'Industrial & Underground',
    icon: 'mdi-factory',
    description: 'From metro stations to data centers — reliable sky simulation for spaces that never see the sun.',
    tags: ['IP65', 'Heavy Duty', '24/7']
  }
];
</script>

<style scoped>
.solution-card {
  border: 1px solid rgba(201, 169, 110, 0.15);
  transition: border-color 0.3s, transform 0.3s;
}

.solution-card:hover {
  border-color: rgba(201, 169, 110, 0.4);
  transform: translateY(-2px);
}
</style>
