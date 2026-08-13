<script setup>
import { useRouter } from 'vue-router'
import { useWordsStore } from '../stores/words.js'
import { useStreakStore } from '../stores/streak.js'

const router = useRouter()
const wordsStore = useWordsStore()
const streakStore = useStreakStore()
</script>

<template>
  <v-container class="py-8" max-width="900">
    <div class="text-center mb-8">
      <h1 class="text-h3 font-weight-bold mb-2">Fiszki</h1>
      <p class="text-body-1 text-medium-emphasis">Ucz się angielskich słówek w swoim tempie</p>
    </div>

    <v-card
      v-if="streakStore.current > 0"
      rounded="xl"
      elevation="2"
      color="orange"
      variant="tonal"
      class="pa-4 mb-6 d-flex align-center ga-3"
    >
      <v-icon icon="mdi-fire" size="36" color="orange-darken-2" />
      <div>
        <div class="text-h6 font-weight-bold">{{ streakStore.current }} dni z rzędu</div>
        <div class="text-body-2 text-medium-emphasis">Najdłuższa passa: {{ streakStore.longest }} dni</div>
      </div>
    </v-card>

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
        :disabled="wordsStore.dueCount === 0"
        @click="router.push('/study')"
      >
        Rozpocznij naukę
      </v-btn>
    </v-card>
  </v-container>
</template>
