export const DEFAULT_CATEGORIES = [
  { key: 'food', label: 'Jedzenie', color: 'orange' },
  { key: 'home', label: 'Dom', color: 'blue' },
  { key: 'work', label: 'Praca', color: 'indigo' },
  { key: 'travel', label: 'Podróże', color: 'teal' },
  { key: 'daily', label: 'Codzienne czynności', color: 'green' },
]

export const CATEGORY_COLOR_PALETTE = [
  'orange', 'blue', 'indigo', 'teal', 'green',
  'purple', 'pink', 'cyan', 'deep-orange', 'brown',
  'blue-grey', 'lime',
]

const DIACRITICS_MAP = {
  ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z',
}

export function slugify(label) {
  const normalized = label
    .trim()
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (ch) => DIACRITICS_MAP[ch] ?? ch)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return normalized || `kategoria-${Date.now()}`
}

export function createCategory(label, existingCount) {
  return {
    key: slugify(label),
    label: label.trim(),
    color: CATEGORY_COLOR_PALETTE[existingCount % CATEGORY_COLOR_PALETTE.length],
  }
}
