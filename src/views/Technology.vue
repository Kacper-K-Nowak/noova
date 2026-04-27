<template>
  <v-container class="py-8" style="max-width: 1100px">
    <h1 class="text-h3 text-center font-weight-light text-primary mb-2">Technology</h1>
    <p class="text-body-1 text-center text-medium-emphasis mb-12" style="max-width: 600px; margin: 0 auto">
      The science and engineering behind our skylight simulation panels.
    </p>

    <!-- Tech pillars -->
    <v-row class="mb-12">
      <v-col v-for="pillar in pillars" :key="pillar.title" cols="12" md="6">
        <v-card color="surface-light" rounded="lg" elevation="0" class="pa-6 h-100 tech-card">
          <v-row no-gutters>
            <v-col cols="3" class="d-flex align-center justify-center">
              <v-icon size="48" color="primary">{{ pillar.icon }}</v-icon>
            </v-col>
            <v-col cols="9">
              <div class="text-h6 font-weight-bold mb-2">{{ pillar.title }}</div>
              <div class="text-body-2 text-medium-emphasis">{{ pillar.description }}</div>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- How it works timeline -->
    <h2 class="text-h5 font-weight-bold text-center mb-8">How It Works</h2>
    <v-timeline side="end" density="comfortable" class="mb-12">
      <v-timeline-item v-for="(step, i) in steps" :key="i" dot-color="primary" size="small">
        <template #opposite>
          <div class="text-h4 font-weight-bold text-primary">0{{ i + 1 }}</div>
        </template>
        <v-card color="surface-light" rounded="lg" elevation="0" class="pa-4" style="border: 1px solid rgba(201,169,110,0.15)">
          <div class="text-subtitle-1 font-weight-bold mb-1">{{ step.title }}</div>
          <div class="text-body-2 text-medium-emphasis">{{ step.text }}</div>
        </v-card>
      </v-timeline-item>
    </v-timeline>

    <!-- Stats row -->
    <v-card color="surface-light" rounded="lg" elevation="0" class="pa-8" style="border: 1px solid rgba(201,169,110,0.2)">
      <v-row>
        <v-col v-for="stat in stats" :key="stat.label" cols="6" md="3" class="text-center">
          <div class="text-h4 font-weight-bold text-primary">{{ stat.value }}</div>
          <div class="text-caption text-medium-emphasis text-uppercase mt-1">{{ stat.label }}</div>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
const pillars = [
  {
    icon: 'mdi-white-balance-sunny',
    title: 'Rayleigh Scattering Engine',
    description: 'Our proprietary nanoparticle diffuser layer replicates the same physical scattering of light that makes the real sky blue, creating an illusion of infinite depth.'
  },
  {
    icon: 'mdi-led-on',
    title: 'Multi-Spectrum LED Array',
    description: 'Custom high-CRI LED arrays produce a continuous spectrum from 2700K to 6500K, matching natural sunlight across every wavelength.'
  },
  {
    icon: 'mdi-brain',
    title: 'Circadian Intelligence',
    description: 'Built-in algorithms adjust color temperature and intensity throughout the day, supporting your natural circadian rhythm for better health.'
  },
  {
    icon: 'mdi-eye-outline',
    title: 'Depth Perception Optics',
    description: 'A multi-layer optical stack creates a convincing sense of depth, making the panel appear as a real window to the sky from any viewing angle.'
  }
];

const steps = [
  { title: 'LED Light Generation', text: 'High-efficiency LED chips generate a broad-spectrum white light with CRI 97+.' },
  { title: 'Nanoparticle Diffusion', text: 'Light passes through our patented nanoparticle layer, scattering blue wavelengths just like the atmosphere.' },
  { title: 'Depth Simulation', text: 'Fresnel lens arrays and micro-optic films create the illusion of infinite sky depth.' },
  { title: 'Smart Control', text: 'On-board MCU adjusts output in real time based on time of day, occupancy sensors, and user preferences.' }
];

const stats = [
  { value: '97+', label: 'CRI Rating' },
  { value: '50K', label: 'Hour Lifespan' },
  { value: '12', label: 'Patents Filed' },
  { value: '40%', label: 'Energy Savings' }
];
</script>

<style scoped>
.tech-card {
  border: 1px solid rgba(201, 169, 110, 0.15);
}
</style>
