# Jiu-jitsu od podstaw

Ścieżka nauki BJJ zbudowana na playliście [Introduction | Full course for beginners to Jiu-Jitsu](https://www.youtube.com/playlist?list=PLDrQXekZsfYZfV1QZ4T5UkxLwFwQ12EbP) kanału Absolute MMA St Kilda – Melbourne (69 filmów, 9 lekcji). Statyczna strona (HTML + JS, bez budowania), wdrażana na GitHub Pages przez GitHub Actions.

## Co jest w środku

- **Techniki**: 24 techniki w 9 lekcjach. Każda technika jest rozbita na fragmenty filmów (192 fragmenty) odtwarzane na stronie: od wskazanej sekundy do końca fragmentu, z zapętlaniem, autoodtwarzaniem kolejnych fragmentów, tempem 0,5× / 0,75× / 1× i osią czasu filmu. Pod odtwarzaczem: na co patrzeć w danym fragmencie, kroki, typowe błędy, ćwiczenia i „kiedy przejść dalej”.
- **Plan kursu**: wszystkie 69 filmów do odhaczania, plan drillingu i sparingu ukierunkowanego z każdej lekcji.
- **Zasady i trening**: rodzaje treningu, hierarchia pozycji, klepanie, duszenia, techniki zabronione, sparing, higiena, pasy.
- Postęp (statusy technik, obejrzane fragmenty i filmy) zapisuje się w `localStorage` przeglądarki.

Filmy osadzane są przez YouTube IFrame API w trybie `youtube-nocookie.com`. Gdy osadzanie jest zablokowane (np. w podglądzie artefaktu claude.ai), strona sama przełącza się na linki otwierające YouTube od właściwej sekundy.

## Struktura

```
site/                     strona (publikowany katalog)
  index.html              układ i style
  app.js                  logika: ścieżka, odtwarzacz, plan, zasady
  data.js                 techniki i fragmenty filmów
  course.js               lekcje, lista 69 filmów, plany treningu, zasady
scripts/validate.mjs      walidacja danych (bez zależności)
.github/workflows/pages.yml  CI/CD: walidacja → budowa → wdrożenie
.github/dependabot.yml    cotygodniowe aktualizacje wersji akcji
```

## Uruchomienie lokalne

```bash
npm start            # albo: python3 -m http.server 8080 --directory site
# http://localhost:8080
npm run validate     # walidacja danych, ta sama co w CI
```

Odtwarzacz YouTube wymaga strony serwowanej przez HTTP (nie `file://`).

## Wdrożenie na GitHub Pages (jednorazowa konfiguracja)

1. Utwórz repozytorium i wypchnij kod na gałąź `main`:
   ```bash
   git init -b main && git add . && git commit -m "Jiu-jitsu od podstaw"
   gh repo create bjj-od-podstaw --public --source=. --push
   ```
2. W repozytorium: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Uruchom workflow ponownie (**Actions → Pages → Re-run** albo kolejny push). Adres strony pojawi się w podsumowaniu joba `Wdrożenie na GitHub Pages` (zwykle `https://<login>.github.io/bjj-od-podstaw/`).

Na darmowym planie GitHub Pages działa dla repozytoriów publicznych.

### Jak działa pipeline

| Zdarzenie | Walidacja | Budowa | Wdrożenie |
|---|---|---|---|
| push do `main` | tak | tak | tak |
| pull request | tak | nie | nie |
| ręcznie (`workflow_dispatch`) | tak | tak | tylko z `main` |

- **Walidacja** (`scripts/validate.mjs`): każdy fragment mieści się w czasie swojego filmu, identyfikatory filmów i technik są poprawne i unikalne, odwołania do wskazówek i błędów istnieją, `index.html` wskazuje istniejące pliki.
- **Budowa**: kopiuje `site/` do `_site/` i dopisuje do adresów skryptów `?v=<sha>`, żeby po wdrożeniu przeglądarki nie trzymały starych wersji z cache Pages.
- **Wdrożenie**: `actions/deploy-pages` do środowiska `github-pages`.

## Edycja treści

Fragment techniki w `site/data.js`:

```js
F('4DHzLvLd-0Y', 115, 132, 'krok', 'Krok przednią nogą, kolano na matę', [2, 3], [])
//  id filmu      start koniec rodzaj  opis                          wskazówki błędy
```

- czasy w sekundach od początku filmu,
- rodzaj: `krok`, `blad`, `podsum`, `cwicz`, `zasada`,
- wskazówki i błędy to numery (od 0) z list `cues` i `errs` tej techniki; pokazują się pod odtwarzaczem jako „Na co patrzeć” i „Błąd do wyłapania”.

Po zmianach uruchom `npm run validate`; ten sam test blokuje wdrożenie w CI.
