import { defineStore } from 'pinia'
import { loadJSON, saveJSON } from '../services/storage.js'

const STREAK_KEY = 'fiszki:streak'
const DAY_MS = 24 * 60 * 60 * 1000

function today() {
  return new Date().toISOString().slice(0, 10)
}

export const useStreakStore = defineStore('streak', {
  state: () => loadJSON(STREAK_KEY, { lastActiveDate: null, current: 0, longest: 0 }),

  actions: {
    recordActivity() {
      const todayStr = today()
      if (this.lastActiveDate === todayStr) return

      const yesterdayStr = new Date(Date.now() - DAY_MS).toISOString().slice(0, 10)
      this.current = this.lastActiveDate === yesterdayStr ? this.current + 1 : 1
      this.longest = Math.max(this.longest, this.current)
      this.lastActiveDate = todayStr

      saveJSON(STREAK_KEY, {
        lastActiveDate: this.lastActiveDate,
        current: this.current,
        longest: this.longest,
      })
    },
  },
})
