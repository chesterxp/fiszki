<script setup>
import { onMounted, ref } from 'vue'
import { useDisplay } from 'vuetify'
import { useWordsStore } from './stores/words.js'
import AppThemeToggle from './components/AppThemeToggle.vue'

const wordsStore = useWordsStore()
const { mobile } = useDisplay()
const drawer = ref(false)

onMounted(() => {
  wordsStore.load()
})

const navItems = [
  { title: 'Pulpit', to: '/', icon: 'mdi-view-dashboard' },
  { title: 'Nauka', to: '/study', icon: 'mdi-cards' },
  { title: 'Słówka', to: '/words', icon: 'mdi-format-list-bulleted' },
  { title: 'Dodaj słówko', to: '/words/add', icon: 'mdi-plus-circle' },
  { title: 'Statystyki', to: '/stats', icon: 'mdi-chart-bar' },
]
</script>

<template>
  <v-app>
    <v-app-bar color="surface" elevation="1">
      <v-app-bar-nav-icon v-if="mobile" @click="drawer = !drawer" />
      <v-toolbar-title class="font-weight-bold">
        <v-icon icon="mdi-cards-outline" class="mr-2" />
        Fiszki
      </v-toolbar-title>

      <template v-if="!mobile">
        <v-btn v-for="item in navItems" :key="item.to" :to="item.to" variant="text" :prepend-icon="item.icon">
          {{ item.title }}
        </v-btn>
      </template>

      <v-spacer v-if="mobile" />
      <AppThemeToggle />
    </v-app-bar>

    <v-navigation-drawer v-if="mobile" v-model="drawer" temporary>
      <v-list nav>
        <v-list-item
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          @click="drawer = false"
        />
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>
