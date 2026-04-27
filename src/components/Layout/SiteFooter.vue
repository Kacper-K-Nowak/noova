<script setup lang="ts">
const footerLinks = [
  {
    title: 'Products',
    items: ['Skylight Panels', 'Grid Systems', 'Office Systems', 'Biophilic Systems']
  },
  {
    title: 'Company',
    items: ['About Us', 'Technology', 'Careers', 'Press']
  },
  {
    title: 'Support',
    items: ['Contact', 'FAQ', 'Installation Guide', 'Warranty']
  }
];
</script>

<template>
  <v-footer color="background" class="pa-8 mt-16">
    <v-container>
      <v-row>
        <v-col cols="12" md="4">
          <span class="text-h5 font-weight-light text-primary noova-logo">noova</span>
          <p class="text-body-2 mt-4 text-medium-emphasis" style="max-width: 280px">
            Transforming indoor spaces with the beauty of natural daylight through advanced skylight technology.
          </p>
        </v-col>

        <v-col v-for="section in footerLinks" :key="section.title" cols="6" md="2">
          <div class="text-subtitle-2 font-weight-bold text-primary mb-3">{{ section.title }}</div>
          <div v-for="item in section.items" :key="item" class="text-body-2 text-medium-emphasis mb-2 footer-link">
            {{ item }}
          </div>
        </v-col>

        <v-col cols="12" md="2">
          <div class="text-subtitle-2 font-weight-bold text-primary mb-3">Follow Us</div>
          <div class="d-flex ga-2">
            <v-btn icon size="small" variant="text">
              <v-icon>mdi-instagram</v-icon>
            </v-btn>
            <v-btn icon size="small" variant="text">
              <v-icon>mdi-twitter</v-icon>
            </v-btn>
            <v-btn icon size="small" variant="text">
              <v-icon>mdi-linkedin</v-icon>
            </v-btn>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-6" />

      <div class="text-center text-caption text-medium-emphasis">
        &copy; {{ new Date().getFullYear() }} Noova. All rights reserved.
      </div>
    </v-container>
  </v-footer>
</template>

<style scoped>
.noova-logo {
  font-family: 'Roboto', sans-serif;
  letter-spacing: 0.35em;
}

.footer-link {
  cursor: pointer;
  transition: color 0.2s;
}

.footer-link:hover {
  color: rgb(var(--v-theme-primary)) !important;
}
</style>
