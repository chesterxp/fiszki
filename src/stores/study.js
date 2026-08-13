import { defineStore } from 'pinia'
import { useWordsStore } from './words.js'
import { useStreakStore } from './streak.js'
import { shuffle } from '../utils/shuffle.js'
import { REVIEW_INTERVALS_DAYS, MASTERY_BOX } from '../models/word.js'
import { loadJSON, saveJSON } from '../services/storage.js'

const DAY_MS = 24 * 60 * 60 * 1000

const DIRECTION_KEY = 'fiszki:direction'
const SESSION_SIZE = 20

export const useStudyStore = defineStore('study', {
  state: () => ({
    sessionQueue: [], // tablica id słówek do przerobienia w tej sesji
    isRevealed: false,
    sessionStats: { reviewed: 0, correct: 0, wrong: 0 },
    started: false,
    initialCount: 0,
    direction: loadJSON(DIRECTION_KEY, 'en-pl'), // 'en-pl' albo 'pl-en'
  }),

  getters: {
    currentWordId: (state) => state.sessionQueue[0] ?? null,

    currentWord: (state) => {
      const wordsStore = useWordsStore()
      const id = state.sessionQueue[0]
      return id ? wordsStore.words.find((w) => w.id === id) ?? null : null
    },

    remainingCount: (state) => state.sessionQueue.length,

    isSessionFinished: (state) => state.started && state.sessionQueue.length === 0,
  },

  actions: {
    setDirection(direction) {
      this.direction = direction
      this.isRevealed = false
      saveJSON(DIRECTION_KEY, direction)
    },

    startSession(categoryKey = null) {
      const wordsStore = useWordsStore()
      const now = Date.now()
      const pool = wordsStore.words.filter((w) => {
        if (w.nextReviewAt !== null && w.nextReviewAt > now) return false
        if (categoryKey && w.category !== categoryKey) return false
        return true
      })
      this.sessionQueue = shuffle(pool).slice(0, SESSION_SIZE).map((w) => w.id)
      this.isRevealed = false
      this.sessionStats = { reviewed: 0, correct: 0, wrong: 0 }
      this.started = true
      this.initialCount = this.sessionQueue.length

      if (this.initialCount > 0) {
        useStreakStore().recordActivity()
      }
    },

    reveal() {
      this.isRevealed = true
    },

    markCorrect() {
      const wordsStore = useWordsStore()
      const word = this.currentWord
      if (!word) return

      const box = Math.min(word.box + 1, REVIEW_INTERVALS_DAYS.length)
      const now = Date.now()
      const patch = {
        streak: word.streak + 1,
        box,
        nextReviewAt: now + REVIEW_INTERVALS_DAYS[box - 1] * DAY_MS,
        lastReviewedAt: now,
        totalCorrect: word.totalCorrect + 1,
      }

      if (box >= MASTERY_BOX && word.masteredAt === null) {
        patch.masteredAt = now
      }

      this.sessionQueue.shift()
      wordsStore.update(word.id, patch)
      this.sessionStats.reviewed += 1
      this.sessionStats.correct += 1
      this.isRevealed = false
    },

    markWrong() {
      const wordsStore = useWordsStore()
      const word = this.currentWord
      if (!word) return

      wordsStore.update(word.id, {
        streak: 0,
        box: 0,
        nextReviewAt: Date.now(),
        lastReviewedAt: Date.now(),
        totalWrong: word.totalWrong + 1,
      })

      this.sessionQueue.shift()
      const insertAt = Math.min(3, this.sessionQueue.length)
      this.sessionQueue.splice(insertAt, 0, word.id)

      this.sessionStats.reviewed += 1
      this.sessionStats.wrong += 1
      this.isRevealed = false
    },

    endSession() {
      this.sessionQueue = []
      this.isRevealed = false
      this.started = false
    },
  },
})
