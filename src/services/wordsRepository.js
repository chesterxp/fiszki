import { loadJSON, saveJSON } from './storage.js'
import { seedWords } from '../data/seedWords.js'
import { createWord, naturalKey, SCHEMA_VERSION } from '../models/word.js'

const WORDS_KEY = 'fiszki:words'
const META_KEY = 'fiszki:meta'

function readMeta() {
  return loadJSON(META_KEY, { schemaVersion: 0 })
}

function writeMeta(meta) {
  saveJSON(META_KEY, meta)
}

function persist(words) {
  saveJSON(WORDS_KEY, words)
  return words
}

/**
 * Wczytuje słówka z localStorage. Przy pierwszym uruchomieniu inicjalizuje
 * dane z seedWords. Przy kolejnych — dogrywa nowe słówka z seed, których
 * użytkownik jeszcze nie ma (np. po aktualizacji seed listy), bez
 * nadpisywania istniejącego postępu nauki.
 */
export function initializeWords() {
  const existing = loadJSON(WORDS_KEY, null)
  const meta = readMeta()

  if (existing === null) {
    const words = seedWords.map((w) => createWord({ ...w, isCustom: false }))
    writeMeta({ schemaVersion: SCHEMA_VERSION })
    return persist(words)
  }

  const existingKeys = new Set(existing.map(naturalKey))
  const missingSeedWords = seedWords
    .map((w) => createWord({ ...w, isCustom: false }))
    .filter((w) => !existingKeys.has(naturalKey(w)))

  if (missingSeedWords.length > 0 || meta.schemaVersion !== SCHEMA_VERSION) {
    const migrated = existing.map((w) =>
      w.box === undefined || w.nextReviewAt === undefined
        ? { ...w, box: 0, nextReviewAt: null }
        : w,
    )
    writeMeta({ schemaVersion: SCHEMA_VERSION })
    return persist([...migrated, ...missingSeedWords])
  }

  return existing
}

export function getAll() {
  return loadJSON(WORDS_KEY, [])
}

export function addWord({ en, pl, category }) {
  const words = getAll()
  const word = createWord({ en, pl, category, isCustom: true })
  return persist([...words, word])
}

export function updateWord(id, patch) {
  const words = getAll()
  const updated = words.map((w) => (w.id === id ? { ...w, ...patch } : w))
  return persist(updated)
}

export function deleteWord(id) {
  const words = getAll()
  return persist(words.filter((w) => w.id !== id))
}
