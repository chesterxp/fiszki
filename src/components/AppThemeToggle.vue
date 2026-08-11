<script setup>
import { ref } from 'vue'
import { useTheme } from 'vuetify'
import { loadJSON, saveJSON } from '../services/storage.js'

const THEME_KEY = 'fiszki:theme'
const theme = useTheme()

const saved = loadJSON(THEME_KEY, 'light')
theme.global.name.value = saved
const isDark = ref(saved === 'dark')

function toggle() {
  isDark.value = !isDark.value
  const name = isDark.value ? 'dark' : 'light'
  theme.global.name.value = name
  saveJSON(THEME_KEY, name)
}
</script>

<template>
  <v-btn :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'" variant="text" @click="toggle" />
</template>
