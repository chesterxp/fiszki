import { defineStore } from 'pinia'
import * as wordsRepository from '../services/wordsRepository.js'
import * as categoriesRepository from '../services/categoriesRepository.js'

export const useWordsStore = defineStore('words', {
  state: () => ({
    words: [],
    categories: [],
  }),

  getters: {
    getCategory: (state) => (key) => state.categories.find((c) => c.key === key),

    byCategory: (state) => (categoryKey) =>
      state.words.filter((w) => w.category === categoryKey),

    masteredCount: (state) => state.words.filter((w) => w.masteredAt !== null).length,

    inProgressCount: (state) => state.words.filter((w) => w.masteredAt === null).length,

    totalCount: (state) => state.words.length,

    dueCount: (state) =>
      state.words.filter((w) => w.nextReviewAt === null || w.nextReviewAt <= Date.now()).length,
  },

  actions: {
    load() {
      this.categories = categoriesRepository.initializeCategories()
      this.words = wordsRepository.initializeWords()
    },

    addCategory(label) {
      this.categories = categoriesRepository.addCategory(label)
      return this.categories[this.categories.length - 1]
    },

    add({ en, pl, category }) {
      this.words = wordsRepository.addWord({ en, pl, category })
    },

    update(id, patch) {
      this.words = wordsRepository.updateWord(id, patch)
    },

    remove(id) {
      this.words = wordsRepository.deleteWord(id)
    },

    resetProgress(id) {
      this.update(id, {
        streak: 0,
        masteredAt: null,
        lastReviewedAt: null,
        totalCorrect: 0,
        totalWrong: 0,
      })
    },
  },
})
