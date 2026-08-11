<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useStudyStore } from '../stores/study.js'
import { useWordsStore } from '../stores/words.js'
import WordCard from '../components/WordCard.vue'
import SessionProgress from '../components/SessionProgress.vue'
import CategoryFilter from '../components/CategoryFilter.vue'

const router = useRouter()
const study = useStudyStore()
const wordsStore = useWordsStore()
const category = ref(null)

onMounted(() => {
  study.startSession(category.value)
})

watch(category, (value) => {
  study.startSession(value)
})

function restart() {
  study.startSession(category.value)
}

function backToDashboard() {
  study.endSession()
  router.push('/')
}
</script>

<template>
  <v-container class="py-8" max-width="700">
    <div class="d-flex align-center justify-space-between mb-4">
      <h1 class="text-h5 font-weight-bold">Tryb nauki</h1>
      <v-btn variant="text" prepend-icon="mdi-close" @click="backToDashboard">Zakończ</v-btn>
    </div>

    <div class="d-flex justify-center mb-4">
      <v-btn-toggle
        :model-value="study.direction"
        color="primary"
        mandatory
        density="comfortable"
        variant="outlined"
        @update:model-value="study.setDirection"
      >
        <v-btn value="en-pl">Angielski → Polski</v-btn>
        <v-btn value="pl-en">Polski → Angielski</v-btn>
      </v-btn-toggle>
    </div>

    <div class="mb-6">
      <CategoryFilter v-model="category" />
    </div>

    <template v-if="wordsStore.inProgressCount === 0">
      <v-card rounded="xl" class="pa-8 text-center" elevation="2">
        <v-icon icon="mdi-check-decagram" size="48" color="success" class="mb-2" />
        <h2 class="text-h5 mb-2">Wszystkie słówka opanowane!</h2>
        <p class="text-body-2 text-medium-emphasis mb-4">Dodaj nowe słówka, aby kontynuować naukę.</p>
        <v-btn color="primary" to="/words/add">Dodaj słówko</v-btn>
      </v-card>
    </template>

    <template v-else-if="study.isSessionFinished">
      <v-card rounded="xl" class="pa-8 text-center" elevation="2">
        <v-icon icon="mdi-party-popper" size="48" color="primary" class="mb-2" />
        <h2 class="text-h5 mb-2">Sesja zakończona!</h2>
        <p class="text-body-1 mb-4">
          Przerobiono: {{ study.sessionStats.reviewed }} ·
          Poprawnie: {{ study.sessionStats.correct }} ·
          Do powtórki: {{ study.sessionStats.wrong }}
        </p>
        <div class="d-flex justify-center ga-2 flex-wrap">
          <v-btn color="primary" @click="restart">Ucz się dalej</v-btn>
          <v-btn variant="tonal" @click="backToDashboard">Wróć do pulpitu</v-btn>
        </div>
      </v-card>
    </template>

    <template v-else-if="study.currentWord">
      <SessionProgress :answered="study.sessionStats.reviewed" :total="study.initialCount" class="mb-6" />

      <WordCard
        :word="study.currentWord"
        :revealed="study.isRevealed"
        :direction="study.direction"
        @reveal="study.reveal"
        class="mb-6"
      />

      <v-row v-if="study.isRevealed" dense>
        <v-col cols="6">
          <v-btn color="error" variant="tonal" block size="large" prepend-icon="mdi-close" @click="study.markWrong">
            Nie znam
          </v-btn>
        </v-col>
        <v-col cols="6">
          <v-btn color="success" variant="tonal" block size="large" prepend-icon="mdi-check" @click="study.markCorrect">
            Znam
          </v-btn>
        </v-col>
      </v-row>
      <div v-else class="text-center text-body-2 text-medium-emphasis">
        Kliknij kartę, aby odkryć tłumaczenie
      </div>
    </template>
  </v-container>
</template>
