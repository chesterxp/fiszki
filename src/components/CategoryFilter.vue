<script setup>
import { useWordsStore } from '../stores/words.js'

const model = defineModel({ default: null })
const wordsStore = useWordsStore()
</script>

<template>
  <v-chip-group
    :model-value="model"
    @update:model-value="(val) => (model = val)"
    selected-class="text-primary"
    column
  >
    <v-chip :value="null" filter variant="tonal">Wszystkie</v-chip>
    <v-chip
      v-for="category in wordsStore.categories"
      :key="category.key"
      :value="category.key"
      :color="category.color"
      filter
      variant="tonal"
    >
      {{ category.label }}
    </v-chip>
  </v-chip-group>
</template>
