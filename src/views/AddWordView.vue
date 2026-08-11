<script setup>
import { ref } from 'vue'
import WordForm from '../components/WordForm.vue'

const showConfirmation = ref(false)

function onSaved() {
  showConfirmation.value = true
}
</script>

<template>
  <v-container class="py-8" max-width="500">
    <h1 class="text-h5 font-weight-bold mb-6">Dodaj nowe słówko</h1>
    <v-card rounded="xl" elevation="2" class="pa-6">
      <WordForm @saved="onSaved" />
    </v-card>

    <v-snackbar v-model="showConfirmation" color="success" timeout="2500">
      Słówko zostało dodane!
    </v-snackbar>
  </v-container>
</template>
