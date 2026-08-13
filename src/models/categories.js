export const DEFAULT_CATEGORIES = [
  { key: 'food', label: 'Jedzenie', color: 'orange' },
  { key: 'home', label: 'Dom', color: 'blue' },
  { key: 'work', label: 'Praca', color: 'indigo' },
  { key: 'travel', label: 'Podróże', color: 'teal' },
  { key: 'daily', label: 'Codzienne czynności', color: 'green' },
  { key: 'finanse', label: 'Finanse', color: 'amber' },
  { key: 'biznes', label: 'Biznes', color: 'deep-purple' },
  { key: 'technologia', label: 'Technologia', color: 'cyan' },
  { key: 'przemieszczanie-sie', label: 'Przemieszczanie się', color: 'brown' },
  { key: 'zdrowie', label: 'Zdrowie', color: 'red' },
  { key: 'edukacja', label: 'Edukacja', color: 'purple' },
  { key: 'pogoda', label: 'Pogoda', color: 'light-blue' },
  { key: 'zakupy', label: 'Zakupy', color: 'pink' },
  { key: 'sport', label: 'Sport', color: 'lime' },
  { key: 'natura', label: 'Natura', color: 'light-green' },
]

export const CATEGORY_COLOR_PALETTE = [
  'orange', 'blue', 'indigo', 'teal', 'green',
  'amber', 'deep-purple', 'cyan', 'brown', 'red',
  'purple', 'light-blue', 'pink', 'lime', 'light-green',
  'blue-grey', 'deep-orange',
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
