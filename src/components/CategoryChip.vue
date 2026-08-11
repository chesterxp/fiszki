<script setup>
import { computed } from 'vue'
import { useWordsStore } from '../stores/words.js'

const props = defineProps({
  categoryKey: { type: String, required: true },
  size: { type: String, default: 'default' },
})

const wordsStore = useWordsStore()
const category = computed(() => wordsStore.getCategory(props.categoryKey))
</script>

<template>
  <v-chip :color="category?.color ?? 'grey'" :size="size" variant="tonal" label>
    {{ category?.label ?? categoryKey }}
  </v-chip>
</template>
