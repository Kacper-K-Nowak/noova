<script setup lang="ts">
import { ref } from 'vue';

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const subjects = ['General Inquiry', 'Product Information', 'Custom Solution', 'Installation Support', 'Partnership'];
</script>

<template>
  <v-container class="py-8" style="max-width: 1100px">
    <h1 class="text-h3 text-center font-weight-light text-primary mb-2">Contact Us</h1>
    <p class="text-body-1 text-center text-medium-emphasis mb-12" style="max-width: 600px; margin: 0 auto">
      Have a question or want to start a project? We'd love to hear from you.
    </p>

    <v-row>
      <!-- Contact form -->
      <v-col cols="12" md="7">
        <v-card color="surface-light" rounded="lg" elevation="0" class="pa-6" style="border: 1px solid rgba(201,169,110,0.15)">
          <div class="text-h6 font-weight-bold mb-4">Send us a message</div>
          <v-form>
            <v-row dense>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.name"
                  label="Full Name"
                  variant="outlined"
                  density="comfortable"
                  color="primary"
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.email"
                  label="Email"
                  type="email"
                  variant="outlined"
                  density="comfortable"
                  color="primary"
                />
              </v-col>
              <v-col cols="12">
                <v-select
                  v-model="form.subject"
                  :items="subjects"
                  label="Subject"
                  variant="outlined"
                  density="comfortable"
                  color="primary"
                />
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="form.message"
                  label="Message"
                  variant="outlined"
                  color="primary"
                  rows="5"
                />
              </v-col>
              <v-col cols="12">
                <v-btn color="primary" variant="flat" rounded="pill" size="large" class="text-uppercase">
                  Send Message
                </v-btn>
              </v-col>
            </v-row>
          </v-form>
        </v-card>
      </v-col>

      <!-- Contact info -->
      <v-col cols="12" md="5">
        <v-card color="surface-light" rounded="lg" elevation="0" class="pa-6 mb-4" style="border: 1px solid rgba(201,169,110,0.15)">
          <div class="text-h6 font-weight-bold mb-4">Get in touch</div>

          <div v-for="info in contactInfo" :key="info.label" class="d-flex align-start mb-4">
            <v-icon color="primary" class="mr-3 mt-1">{{ info.icon }}</v-icon>
            <div>
              <div class="text-subtitle-2 font-weight-bold">{{ info.label }}</div>
              <div class="text-body-2 text-medium-emphasis">{{ info.value }}</div>
            </div>
          </div>
        </v-card>

        <!-- Map placeholder -->
        <v-card color="surface-light" rounded="lg" elevation="0" style="border: 1px solid rgba(201,169,110,0.15)">
          <div class="d-flex align-center justify-center" style="height: 200px; background: linear-gradient(135deg, rgba(201,169,110,0.06), rgba(30,80,180,0.04))">
            <div class="text-center">
              <v-icon size="48" color="primary">mdi-map-marker-outline</v-icon>
              <div class="text-caption text-medium-emphasis mt-2">Map Placeholder</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
const contactInfo = [
  { icon: 'mdi-map-marker-outline', label: 'Address', value: 'Noova HQ, Kurfürstendamm 42, 10719 Berlin, Germany' },
  { icon: 'mdi-email-outline', label: 'Email', value: 'hello@noova.com' },
  { icon: 'mdi-phone-outline', label: 'Phone', value: '+49 30 123 4567' },
  { icon: 'mdi-clock-outline', label: 'Hours', value: 'Mon – Fri, 9:00 – 18:00 CET' }
];
</script>
