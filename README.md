# Fiszki

Aplikacja webowa do nauki słówek angielskich metodą fiszek (flashcards), wykorzystująca system powtórek oparty na metodzie Leitnera.

## Do czego służy

Fiszki pomagają zapamiętywać angielskie słówka i ich polskie tłumaczenia poprzez regularne powtórki. Aplikacja sama decyduje, które słówka pokazać danego dnia — te, których jeszcze nie opanowano lub które zgodnie z harmonogramem powtórek wymagają przypomnienia.

### Główne funkcje

- **Nauka fiszkami** — losowe karty ze słówkami wymagającymi powtórki; nauka w obu kierunkach (angielski → polski lub polski → angielski).
- **System powtórek (Leitner)** — każde słówko ma swój "boks" (0–5); poprawna odpowiedź przesuwa słówko do wyższego boksu z dłuższym odstępem do następnej powtórki (1, 3, 7, 14, 30 dni), błędna odpowiedź wraca je do boksu 0.
- **Passa dni nauki** — licznik kolejnych dni z aktywnością w aplikacji oraz najdłuższa passa.
- **Zarządzanie słówkami** — przeglądanie listy słówek, dodawanie własnych, przypisywanie do kategorii.
- **Kategorie** — słówka pogrupowane tematycznie (np. Jedzenie, Praca, Podróże, Zdrowie), z możliwością dodawania nowych kategorii.
- **Statystyki** — podsumowanie postępów: liczba wszystkich, opanowanych i będących w trakcie nauki słówek.
- **Wymowa** — odsłuchanie wymowy słówka (Web Speech API), jeśli przeglądarka to wspiera.
- **Tryb ciemny/jasny** — przełącznik motywu kolorystycznego interfejsu.

Wszystkie dane (słówka, kategorie, postępy nauki, passa, ustawienia) są zapisywane lokalnie w przeglądarce (`localStorage`) — aplikacja nie wymaga backendu ani logowania.

## Stos technologiczny

- [Vue 3](https://vuejs.org/) (`<script setup>`) + [Vite](https://vite.dev/)
- [Vuetify](https://vuetifyjs.com/) — komponenty UI
- [Pinia](https://pinia.vuejs.org/) — zarządzanie stanem

## Rozwój lokalny

```sh
npm install
npm run dev
```

## Budowanie produkcyjne

```sh
npm run build
npm run preview
```
