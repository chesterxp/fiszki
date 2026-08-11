import { loadJSON, saveJSON } from './storage.js'
import { DEFAULT_CATEGORIES, createCategory } from '../models/categories.js'

const CATEGORIES_KEY = 'fiszki:categories'

function persist(categories) {
  saveJSON(CATEGORIES_KEY, categories)
  return categories
}

export function initializeCategories() {
  const existing = loadJSON(CATEGORIES_KEY, null)
  if (existing === null) {
    return persist(DEFAULT_CATEGORIES)
  }
  return existing
}

export function getAll() {
  return loadJSON(CATEGORIES_KEY, DEFAULT_CATEGORIES)
}

export function addCategory(label) {
  const categories = getAll()
  const category = createCategory(label, categories.length)
  if (categories.some((c) => c.key === category.key)) {
    throw new Error('Kategoria o tej nazwie już istnieje.')
  }
  return persist([...categories, category])
}
