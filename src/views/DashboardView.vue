<script setup>
import { useRouter } from 'vue-router'
import { useWordsStore } from '../stores/words.js'

const router = useRouter()
const wordsStore = useWordsStore()
</script>

<template>
  <v-container class="py-8" max-width="900">
    <div class="text-center mb-8">
      <h1 class="text-h3 font-weight-bold mb-2">Fiszki</h1>
      <p class="text-body-1 text-medium-emphasis">Ucz się angielskich słówek w swoim tempie</p>
    </div>

    <v-row class="mb-6">
      <v-col cols="6" sm="4">
        <v-card rounded="xl" elevation="2" class="text-center pa-4">
          <div class="text-h4 font-weight-bold">{{ wordsStore.totalCount }}</div>
          <div class="text-body-2 text-medium-emphasis">Wszystkich słówek</div>
        </v-card>
      </v-col>
      <v-col cols="6" sm="4">
        <v-card rounded="xl" elevation="2" class="text-center pa-4">
          <div class="text-h4 font-weight-bold text-success">{{ wordsStore.masteredCount }}</div>
          <div class="text-body-2 text-medium-emphasis">Opanowanych</div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="4">
        <v-card rounded="xl" elevation="2" class="text-center pa-4">
          <div class="text-h4 font-weight-bold text-warning">{{ wordsStore.inProgressCount }}</div>
          <div class="text-body-2 text-medium-emphasis">Do nauki / powtórek</div>
        </v-card>
      </v-col>
    </v-row>

    <v-card rounded="xl" elevation="3" class="pa-6 text-center">
      <v-icon icon="mdi-cards" size="48" color="primary" class="mb-2" />
      <h2 class="text-h5 font-weight-bold mb-2">Gotowy na naukę?</h2>
      <p class="text-body-2 text-medium-emphasis mb-4">
        Losowe fiszki z powtórkami słówek, których jeszcze nie opanowałeś.
      </p>
      <v-btn
        color="primary"
        size="large"
        rounded="lg"
        prepend-icon="mdi-play"
        :disabled="wordsStore.inProgressCount === 0"
        @click="router.push('/study')"
      >
        Rozpocznij naukę
      </v-btn>
    </v-card>
  </v-container>
</template>
