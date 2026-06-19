<template>
  <v-container class="py-8" style="max-width: 1100px">
    <h1 class="text-h3 text-center font-weight-light text-primary mb-2">About Noova</h1>
    <p class="text-body-1 text-center text-medium-emphasis mb-12" style="max-width: 600px; margin: 0 auto">
      We're on a mission to bring natural daylight into every indoor space on the planet.
    </p>

    <!-- Story section -->
    <v-row class="mb-12">
      <v-col cols="12" md="6">
        <v-card
          color="surface-light"
          rounded="lg"
          elevation="0"
          class="h-100 d-flex align-center justify-center"
          style="min-height: 300px; border: 1px solid rgba(201, 169, 110, 0.15)"
        >
          <div class="text-center pa-8">
            <v-icon size="80" color="primary">mdi-image-outline</v-icon>
            <div class="text-caption text-medium-emphasis mt-2">Team / Office Photo</div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" md="6" class="d-flex align-center">
        <div>
          <div class="text-overline text-primary mb-2">Our Story</div>
          <h2 class="text-h5 font-weight-bold mb-4">111111</h2>
          <p class="text-body-1 text-medium-emphasis mb-4">
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget
            aliquam nisl nunc eget nunc. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam nisl nunc eget nunc.
          </p>
          <p class="text-body-1 text-medium-emphasis">
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget
            aliquam nisl nunc eget nunc. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam nisl nunc eget nunc.
          </p>
        </div>
      </v-col>
    </v-row>

    <!-- Values -->
    <h2 class="text-h5 font-weight-bold text-center mb-8">Our Values</h2>
    <v-row class="mb-12">
      <v-col v-for="value in values" :key="value.title" cols="12" sm="6" md="3">
        <v-card color="surface-light" rounded="lg" elevation="0" class="pa-5 text-center h-100 value-card">
          <v-icon size="40" color="primary" class="mb-3">{{ value.icon }}</v-icon>
          <div class="text-subtitle-1 font-weight-bold mb-2">{{ value.title }}</div>
          <div class="text-body-2 text-medium-emphasis">{{ value.text }}</div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Team -->
    <h2 class="text-h5 font-weight-bold text-center mb-8">Leadership</h2>
    <v-row>
      <v-spacer />
      <v-col v-for="member in team" :key="member.name" cols="12" sm="6" md="3">
        <v-card color="surface-light" rounded="lg" elevation="0" class="text-center pa-5 h-100">
          <v-avatar size="80" color="surface-variant" class="mb-3">
            <v-icon size="40" color="primary">mdi-account</v-icon>
          </v-avatar>
          <div class="text-subtitle-1 font-weight-bold">{{ member.name }}</div>
          <div class="text-caption text-primary">{{ member.role }}</div>
        </v-card>
      </v-col>
      <v-spacer />                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
const values = [
  { icon: 'mdi-lightbulb-outline', title: 'Innovation', text: 'Pushing the boundaries of lighting technology every day.' },
  { icon: 'mdi-leaf', title: 'Sustainability', text: '40% less energy than traditional lighting. Zero mercury.' },
  { icon: 'mdi-heart-outline', title: 'Well-being', text: 'Designed for human health, comfort, and circadian harmony.' },
  { icon: 'mdi-handshake-outline', title: 'Partnership', text: 'We work closely with architects and designers on every project.' }
];

const team = [
  { name: 'imie nazwisko', role: 'CEO & Co-Founder' },
  { name: 'imie nazwisko', role: 'CTO & Co-Founder' }
];
</script>

<style scoped>
.value-card {
  border: 1px solid rgba(201, 169, 110, 0.15);
}
</style>
