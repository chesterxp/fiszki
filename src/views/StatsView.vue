<script setup>
import { computed } from 'vue'
import { useWordsStore } from '../stores/words.js'

const wordsStore = useWordsStore()

const perCategory = computed(() =>
  wordsStore.categories.map((cat) => {
    const words = wordsStore.byCategory(cat.key)
    const mastered = words.filter((w) => w.masteredAt !== null).length
    const percent = words.length === 0 ? 0 : (mastered / words.length) * 100
    return { ...cat, total: words.length, mastered, percent }
  }),
)
</script>

<template>
  <v-container class="py-8" max-width="700">
    <h1 class="text-h5 font-weight-bold mb-6">Statystyki nauki</h1>

    <v-card
      v-for="cat in perCategory"
      :key="cat.key"
      rounded="lg"
      elevation="1"
      class="pa-4 mb-3"
    >
      <div class="d-flex justify-space-between mb-2">
        <span class="font-weight-medium">{{ cat.label }}</span>
        <span class="text-body-2 text-medium-emphasis">{{ cat.mastered }} / {{ cat.total }}</span>
      </div>
      <v-progress-linear :model-value="cat.percent" :color="cat.color" height="10" rounded />
    </v-card>
  </v-container>
</template>
