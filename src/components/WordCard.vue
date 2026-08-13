<script setup>
import CategoryChip from './CategoryChip.vue'
import { isSpeechSupported, speak } from '../utils/speech.js'

const props = defineProps({
  word: { type: Object, required: true },
  revealed: { type: Boolean, default: false },
  direction: { type: String, default: 'en-pl' }, // 'en-pl' albo 'pl-en'
})

defineEmits(['reveal'])

const front = () => (props.direction === 'pl-en' ? props.word.pl : props.word.en)
const back = () => (props.direction === 'pl-en' ? props.word.en : props.word.pl)

const speechSupported = isSpeechSupported()

function speakWord() {
  speak(props.word.en)
}
</script>

<template>
  <v-card class="word-card" elevation="4" rounded="xl" @click="!revealed && $emit('reveal')">
    <v-card-item>
      <template #append>
        <div class="d-flex align-center ga-2">
          <v-btn
            v-if="speechSupported"
            icon="mdi-volume-high"
            variant="text"
            size="small"
            @click.stop="speakWord"
          />
          <CategoryChip :category-key="word.category" size="small" />
        </div>
      </template>
    </v-card-item>

    <v-card-text class="text-center py-6">
      <div class="text-h2 font-weight-bold mb-3">{{ front() }}</div>
      <v-divider class="my-3" />
      <transition name="fade">
        <div v-if="revealed" class="text-h3 text-primary font-weight-medium">{{ back() }}</div>
        <div v-else class="text-body-1 text-medium-emphasis">Kliknij, aby zobaczyć tłumaczenie</div>
      </transition>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.word-card {
  cursor: pointer;
  min-height: 220px;
}

.fade-enter-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from {
  opacity: 0;
}
</style>
