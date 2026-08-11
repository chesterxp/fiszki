// Dane startowe: 50 słówek angielskich z tłumaczeniami, po 10 na kategorię.
// Pola stanu nauki (streak, masteredAt itd.) są dodawane w wordsRepository.

export const seedWords = [
  // food
  { en: 'apple', pl: 'jabłko', category: 'food' },
  { en: 'bread', pl: 'chleb', category: 'food' },
  { en: 'cheese', pl: 'ser', category: 'food' },
  { en: 'milk', pl: 'mleko', category: 'food' },
  { en: 'egg', pl: 'jajko', category: 'food' },
  { en: 'meat', pl: 'mięso', category: 'food' },
  { en: 'vegetable', pl: 'warzywo', category: 'food' },
  { en: 'soup', pl: 'zupa', category: 'food' },
  { en: 'sugar', pl: 'cukier', category: 'food' },
  { en: 'water', pl: 'woda', category: 'food' },

  // home
  { en: 'house', pl: 'dom', category: 'home' },
  { en: 'kitchen', pl: 'kuchnia', category: 'home' },
  { en: 'bedroom', pl: 'sypialnia', category: 'home' },
  { en: 'window', pl: 'okno', category: 'home' },
  { en: 'door', pl: 'drzwi', category: 'home' },
  { en: 'table', pl: 'stół', category: 'home' },
  { en: 'chair', pl: 'krzesło', category: 'home' },
  { en: 'bed', pl: 'łóżko', category: 'home' },
  { en: 'garden', pl: 'ogród', category: 'home' },
  { en: 'roof', pl: 'dach', category: 'home' },

  // work
  { en: 'job', pl: 'praca', category: 'work' },
  { en: 'office', pl: 'biuro', category: 'work' },
  { en: 'meeting', pl: 'spotkanie', category: 'work' },
  { en: 'salary', pl: 'wynagrodzenie', category: 'work' },
  { en: 'colleague', pl: 'kolega z pracy', category: 'work' },
  { en: 'deadline', pl: 'termin', category: 'work' },
  { en: 'manager', pl: 'kierownik', category: 'work' },
  { en: 'task', pl: 'zadanie', category: 'work' },
  { en: 'email', pl: 'e-mail', category: 'work' },
  { en: 'contract', pl: 'umowa', category: 'work' },

  // travel
  { en: 'airport', pl: 'lotnisko', category: 'travel' },
  { en: 'ticket', pl: 'bilet', category: 'travel' },
  { en: 'passport', pl: 'paszport', category: 'travel' },
  { en: 'luggage', pl: 'bagaż', category: 'travel' },
  { en: 'hotel', pl: 'hotel', category: 'travel' },
  { en: 'map', pl: 'mapa', category: 'travel' },
  { en: 'journey', pl: 'podróż', category: 'travel' },
  { en: 'train', pl: 'pociąg', category: 'travel' },
  { en: 'beach', pl: 'plaża', category: 'travel' },
  { en: 'suitcase', pl: 'walizka', category: 'travel' },

  // daily
  { en: 'to wake up', pl: 'budzić się', category: 'daily' },
  { en: 'to eat', pl: 'jeść', category: 'daily' },
  { en: 'to sleep', pl: 'spać', category: 'daily' },
  { en: 'to walk', pl: 'chodzić', category: 'daily' },
  { en: 'to work', pl: 'pracować', category: 'daily' },
  { en: 'to read', pl: 'czytać', category: 'daily' },
  { en: 'to clean', pl: 'sprzątać', category: 'daily' },
  { en: 'to cook', pl: 'gotować', category: 'daily' },
  { en: 'to drive', pl: 'prowadzić (samochód)', category: 'daily' },
  { en: 'to rest', pl: 'odpoczywać', category: 'daily' },
]
