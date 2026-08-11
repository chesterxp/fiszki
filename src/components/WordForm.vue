<script setup>
import { ref } from 'vue'
import { useWordsStore } from '../stores/words.js'

const emit = defineEmits(['saved'])

const wordsStore = useWordsStore()
const en = ref('')
const pl = ref('')
const category = ref(wordsStore.categories[0]?.key ?? null)
const formRef = ref(null)

const rules = {
  required: (v) => !!v?.trim() || 'To pole jest wymagane',
}

async function submit() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  wordsStore.add({ en: en.value, pl: pl.value, category: category.value })
  emit('saved')
  en.value = ''
  pl.value = ''
  formRef.value.resetValidation()
}
</script>

<template>
  <v-form ref="formRef" @submit.prevent="submit">
    <v-text-field
      v-model="en"
      label="Słowo po angielsku"
      :rules="[rules.required]"
      variant="outlined"
      class="mb-2"
      autofocus
    />
    <v-text-field
      v-model="pl"
      label="Tłumaczenie po polsku"
      :rules="[rules.required]"
      variant="outlined"
      class="mb-2"
    />
    <v-select
      v-model="category"
      :items="wordsStore.categories"
      item-title="label"
      item-value="key"
      label="Kategoria"
      :rules="[rules.required]"
      variant="outlined"
      class="mb-2"
    />
    <v-btn type="submit" color="primary" block size="large">Dodaj słówko</v-btn>
  </v-form>
</template>
