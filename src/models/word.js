import { generateId } from '../utils/id.js'

export const MASTERY_THRESHOLD = 3
export const SCHEMA_VERSION = 2

// Odstępy (w dniach) do kolejnej powtórki, indeksowane numerem "boksu" Leitnera.
export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30]
export const MASTERY_BOX = 3 // boks odpowiadający dotychczasowemu progowi "opanowane"

export function createWord({ en, pl, category, isCustom = false }) {
  return {
    id: generateId(),
    en: en.trim(),
    pl: pl.trim(),
    category,
    isCustom,
    createdAt: Date.now(),
    streak: 0,
    box: 0,
    nextReviewAt: null,
    masteredAt: null,
    lastReviewedAt: null,
    totalCorrect: 0,
    totalWrong: 0,
  }
}

export function naturalKey(word) {
  return `${word.en.trim().toLowerCase()}::${word.category}`
}
