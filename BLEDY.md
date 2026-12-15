# Błędy w kodzie startowym

Każdy błąd, który znajdziesz, opisz tu jako osobny punkt w formacie Conventional Comments (CONVENTIONS §7): gdzie jest (plik i linia w kodzie startowym), co jest nie tak i dlaczego. Pod spodem podaj commit z poprawką albo napisz, dlaczego jej nie robisz. Możesz pisać po polsku albo po angielsku.

Przykład:

```
issue (blocking): `src/app/przyklad/page.tsx:12` The list drops its last item because the loop stops one step early.

Poprawka: fix(przyklad): include the last item
```

## Znalezione błędy

Numery linii odnoszą się do kodu startowego z commita `43e68e0` na gałęzi `main`.

### Role użytkowników

issue (blocking): `src/lib/session/role.ts:18` Funkcja `getRole()` zwracała rolę Obserwatora, gdy brakowało ciasteczka lub miało ono nieprawidłową wartość. Według README użytkownik, który nie wybrał roli, jest Gościem.

Poprawka: `54a7cc1` — `fix(session): default to guest for missing or invalid roles`

issue (blocking): `src/lib/session/actions.ts:8` Akcja `setRole()` zapisywała dowolną wartość z formularza. Brak pola `role` zamieniała na tekst `"null"`, przez co błędne żądanie mogło nadpisać poprawny wybór użytkownika.

Poprawka: `15de32d` — `fix(session): validate the role before setting the cookie`

issue (non-blocking): `src/components/Header.tsx:32-50` Po kliknięciu roli przełącznik nie pokazywał, że zmiana trwa. Serwer renderuje wtedy stronę od nowa, co w dzienniku zajmuje około 1,5 s, więc kliknięcie wyglądało na zignorowane. Teraz wybrany przycisk pokazuje wskaźnik ładowania, a czytnik ekranu dostaje komunikat.

Poprawka: `6dc1c89` — `fix(header): show progress while the role changes`

### Klient API

issue (blocking): `src/lib/api.ts:22-23` Klient zamieniał tablicę pogód na jedną wartość `sunny,rainy`, a pustą tablicę na `weather=`. W obu przypadkach API zwracało 422. Każda wybrana pogoda wymaga osobnego parametru `weather`, a brak wyboru oznacza pominięcie parametru.

Poprawka: `31d5f5f` — `fix(api): serialize arrays as repeated query parameters`

### Kolekcja

issue (blocking): `src/app/kolekcja/search-params.ts:4` i `src/lib/clouds/queries.ts:7` Parser i funkcja `getClouds()` przyjmowały dowolny tekst. Otwarcie `/kolekcja?rzadkosc=xyz` kończyło się błędem 422. Teraz parser akceptuje tylko wartości z `RARITIES`, a nieznaną wartość traktuje jak brak filtra.

Poprawka: `fd8f06b` — `fix(collection): validate rarity search parameters`

issue (blocking): `src/app/kolekcja/RarityFilter.tsx:11-13` Domyślny tryb `shallow` w `nuqs` zmieniał adres i zaznaczenie przycisku bez ponownego pobrania kolekcji na serwerze. Lista nadal pokazywała wyniki poprzedniego wyboru.

Poprawka: `9d1ee9e` — `fix(collection): refresh the list when the rarity changes`

issue (non-blocking): `src/lib/clouds/schemas.ts:40` Schemat sprawdzał jedynie, czy puszystość jest liczbą całkowitą. Przepuszczał np. `6`, mimo że API określa zakres od 1 do 5. Ten sam schemat pola obsługuje listę i szczegóły chmurki.

Poprawka: `96a3ff0` — `fix(clouds): enforce the fluffiness range`

### Responsywność i dostępność

issue (blocking): `src/components/Header.tsx:12-15` Logo, nawigacja i przełącznik ról musiały zmieścić się w jednym wierszu. Przy szerokości 360 px elementy wychodziły poza ekran. Na małych ekranach logo zajmuje teraz osobny wiersz, a pozostałe elementy mogą się zawijać (CONVENTIONS §5).

Poprawka: `07de765` — `fix(header): wrap navigation and role controls on small screens`

issue (blocking): `src/components/ui/dialog.tsx:28-30` Przycisk zamykania zawierał wyłącznie ikonę ukrytą przed czytnikami ekranu. Bez dostępnej nazwy użytkownik nie mógł rozpoznać funkcji przycisku. Teraz ma on etykietę „Zamknij”.

Poprawka: `ba86081` — `fix(dialog): give the close button an accessible name`

issue (non-blocking): `src/components/CloudCard.tsx:18-23` Tekst alternatywny obrazka powtarzał imię chmurki z nagłówka w tym samym linku. Czytnik ekranu mógł odczytać je dwukrotnie. Pusty atrybut `alt` pozostawia imię w nagłówku.

Poprawka: `e53466b` — `fix(cloud-card): avoid repeating the cloud name in links`

### Backend

issue (non-blocking): `src/server/router.ts:144-148` Walidacja daty w `POST /sightings` sprawdza format i wynik `Date.parse()`. Ta funkcja normalizuje część nieistniejących dat, więc API przyjmuje i zapisuje np. `2025-02-30`.

Bez poprawki w backendzie. README wyklucza zmiany w `src/server/`. Przy dodawaniu obserwacji formularz i Server Action sprawdzają datę za pomocą `z.iso.date()` przed wysłaniem jej do API.
