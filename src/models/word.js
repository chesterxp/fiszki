import { generateId } from '../utils/id.js'

export const MASTERY_THRESHOLD = 3
export const SCHEMA_VERSION = 1

export function createWord({ en, pl, category, isCustom = false }) {
  return {
    id: generateId(),
    en: en.trim(),
    pl: pl.trim(),
    category,
    isCustom,
    createdAt: Date.now(),
    streak: 0,
    masteredAt: null,
    lastReviewedAt: null,
    totalCorrect: 0,
    totalWrong: 0,
  }
}

export function naturalKey(word) {
  return `${word.en.trim().toLowerCase()}::${word.category}`
}
