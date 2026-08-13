<script setup>
import { computed, ref } from 'vue'
import { useWordsStore } from '../stores/words.js'
import CategoryChip from '../components/CategoryChip.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import { isSpeechSupported, speak } from '../utils/speech.js'

const wordsStore = useWordsStore()
const speechSupported = isSpeechSupported()
const category = ref(null)
const search = ref('')

const showCategoryDialog = ref(false)
const newCategoryLabel = ref('')
const categoryError = ref('')
const categoryFormRef = ref(null)

const categoryRules = {
  required: (v) => !!v?.trim() || 'Podaj nazwę kategorii',
}

function openCategoryDialog() {
  newCategoryLabel.value = ''
  categoryError.value = ''
  showCategoryDialog.value = true
}

async function submitCategory() {
  const { valid } = await categoryFormRef.value.validate()
  if (!valid) return

  try {
    wordsStore.addCategory(newCategoryLabel.value)
    showCategoryDialog.value = false
  } catch (err) {
    categoryError.value = err.message
  }
}

const filteredWords = computed(() => {
  return wordsStore.words.filter((w) => {
    if (category.value && w.category !== category.value) return false
    if (search.value) {
      const q = search.value.toLowerCase()
      if (!w.en.toLowerCase().includes(q) && !w.pl.toLowerCase().includes(q)) return false
    }
    return true
  })
})

function removeWord(id) {
  wordsStore.remove(id)
}

function speakWord(en) {
  speak(en)
}
</script>

<template>
  <v-container class="py-8" max-width="900">
    <div class="d-flex align-center justify-space-between mb-4 flex-wrap ga-2">
      <h1 class="text-h5 font-weight-bold">Wszystkie słówka</h1>
      <div class="d-flex ga-2">
        <v-btn variant="tonal" prepend-icon="mdi-shape-plus" @click="openCategoryDialog">
          Dodaj kategorię
        </v-btn>
        <v-btn color="primary" prepend-icon="mdi-plus" to="/words/add">Dodaj słówko</v-btn>
      </div>
    </div>

    <v-dialog v-model="showCategoryDialog" max-width="420">
      <v-card rounded="xl" class="pa-2">
        <v-card-title>Nowa kategoria</v-card-title>
        <v-card-text>
          <v-form ref="categoryFormRef" @submit.prevent="submitCategory">
            <v-text-field
              v-model="newCategoryLabel"
              label="Nazwa kategorii"
              :rules="[categoryRules.required]"
              :error-messages="categoryError ? [categoryError] : []"
              variant="outlined"
              autofocus
              @update:model-value="categoryError = ''"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="showCategoryDialog = false">Anuluj</v-btn>
          <v-btn color="primary" @click="submitCategory">Dodaj</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-text-field
      v-model="search"
      label="Szukaj słówka..."
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
      density="comfortable"
      clearable
      class="mb-4"
    />

    <div class="mb-4">
      <CategoryFilter v-model="category" />
    </div>

    <v-alert v-if="filteredWords.length === 0" type="info" variant="tonal" class="mb-4">
      Brak słówek spełniających kryteria.
    </v-alert>

    <v-row>
      <v-col v-for="word in filteredWords" :key="word.id" cols="12" sm="6">
        <v-card rounded="lg" elevation="1" class="pa-4">
          <div class="d-flex justify-space-between align-start">
            <div>
              <div class="d-flex align-center ga-1">
                <span class="text-h6 font-weight-bold">{{ word.en }}</span>
                <v-btn
                  v-if="speechSupported"
                  icon="mdi-volume-high"
                  variant="text"
                  size="x-small"
                  @click="speakWord(word.en)"
                />
              </div>
              <div class="text-body-2 text-medium-emphasis">{{ word.pl }}</div>
            </div>
            <div class="d-flex flex-column align-end ga-1">
              <CategoryChip :category-key="word.category" size="small" />
              <v-chip v-if="word.masteredAt" size="small" color="success" variant="tonal">
                Opanowane
              </v-chip>
              <v-chip v-else size="small" color="warning" variant="tonal">W trakcie nauki</v-chip>
            </div>
          </div>
          <div class="d-flex justify-end mt-2">
            <v-btn
              v-if="word.isCustom"
              size="small"
              variant="text"
              color="error"
              prepend-icon="mdi-delete"
              @click="removeWord(word.id)"
            >
              Usuń
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
