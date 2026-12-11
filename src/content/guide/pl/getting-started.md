---
title: Pierwsze kroki
description: Instalacja S.O.K, przegląd interfejsu i porządkowanie pierwszego folderu.
order: 1
---

S.O.K (Storage Organisation Kit) rozpoznaje pliki multimedialne za pomocą internetowych baz danych, a następnie zmienia ich nazwy i przenosi je do czystej biblioteki, zgodnej z Plex, Jellyfin i Kodi.

## Instalacja

S.O.K jest dostępny dla **Windows 10 i 11 (64-bit)**, **macOS na Apple Silicon** (M1 lub nowszy) oraz **Linux** (64-bit, Intel/AMD lub ARM).

### Windows

1. Na stronie [Pobierz](/pl/download) należy pobrać instalator (`SOK_Setup_vX.Y.Z.exe`).
2. Następnie należy uruchomić instalator. Jest w języku angielskim; opcja **Create a desktop shortcut** tworzy skrót na pulpicie.
3. **S.O.K** uruchamia się z menu Start lub z pulpitu.

> Przy pierwszym uruchomieniu instalatora Windows SmartScreen może wyświetlić ostrzeżenie. Wystarczy kliknąć **Więcej informacji**, a potem **Uruchom mimo to**.

### macOS

1. Na stronie [Pobierz](/pl/download) należy pobrać obraz dysku (`SOK_macOS_vX.Y.Z.dmg`).
2. Po otwarciu obrazu dysku należy przeciągnąć **S.O.K** do folderu **Aplikacje**.
3. **S.O.K** uruchamia się z folderu Aplikacje lub z Launchpada.

> Przy pierwszym otwarciu S.O.K macOS informuje, że nie może zweryfikować dewelopera. Należy zamknąć komunikat, otworzyć **Ustawienia systemowe → Prywatność i ochrona**, przewinąć w dół i kliknąć **Otwórz mimo to** obok komunikatu o S.O.K, a następnie potwierdzić hasłem. Wystarczy zrobić to raz.

### Linux

S.O.K jest dostarczany jako AppImage: jeden plik, który działa na większości dystrybucji, bez instalacji.

1. Na stronie [Pobierz](/pl/download) należy pobrać AppImage dla swojego procesora:
   - **Intel/AMD** (`SOK_Linux_vX.Y.Z_x86_64.AppImage`) dla większości komputerów.
   - **ARM** (`SOK_Linux_vX.Y.Z_aarch64.AppImage`) dla komputerów ARM.

   W razie wątpliwości polecenie `uname -m` w terminalu wypisuje `x86_64` lub `aarch64`.
2. Plik musi mieć prawo do uruchamiania: w menedżerze plików należy kliknąć go prawym przyciskiem, otworzyć **Właściwości** i włączyć **Zezwolenie na wykonywanie pliku jako programu** (nazwa zależy od środowiska). W terminalu: `chmod +x SOK_Linux_*.AppImage`.
3. Dwukrotne kliknięcie pliku uruchamia **S.O.K**. Aplikacja dodaje się do menu aplikacji, więc następnym razem można ją uruchomić stamtąd.

> Wersja Intel/AMD wymaga Ubuntu 22.04, Debiana 12, Fedory 35 lub nowszej dystrybucji. Wersja ARM wymaga Ubuntu 24.04, Debiana 13, Fedory 40 lub nowszej.

S.O.K działa bez konfiguracji: główne bazy danych (TMDB, TVDB) mają wbudowany klucz. Potrzebne jest tylko połączenie z internetem.

## Interfejs

U góry okna znajduje się nawigacja:

- sześcian **S.O.K** prowadzi z powrotem na stronę główną;
- **Filmy**, **Seriale**, **Muzyka**, **Książki** i **Gry** otwierają stronę danego typu. Mała liczba obok strony mówi, ile plików czeka na niej na uporządkowanie;
- po prawej półki otwierają [Bibliotekę](/pl/guide/library), zegar [Historię](/pl/guide/history), a koło zębate [Ustawienia](/pl/guide/settings).

Na Macu strony otwiera też menu **Widok**: <kbd>Cmd</kbd>+<kbd>1</kbd> dla strony głównej, od <kbd>Cmd</kbd>+<kbd>2</kbd> do <kbd>Cmd</kbd>+<kbd>6</kbd> dla pięciu typów, <kbd>Cmd</kbd>+<kbd>Y</kbd> dla Historii.

Wszystkie strony mają ten sam układ: po lewej to, co trzeba uporządkować, a po prawej **scena**, która pokazuje wybrany element (jego plakat lub okładkę, to, co znalazł S.O.K, i dokąd trafi).

### Strona główna

Strona główna mówi **Upuść tu wszystko.** Pliki lub foldery można upuścić w dowolnym miejscu okna albo kliknąć **Wybierz folder** (<kbd>Cmd</kbd>+<kbd>O</kbd> na Macu, <kbd>Ctrl</kbd>+<kbd>O</kbd> w Windows i Linuksie).

S.O.K sortuje pliki według typu i wysyła każdy na jego stronę, która od razu go wyszukuje. Strona główna pokazuje wtedy jeden wiersz na typ, z liczbą rozpoznanych plików i plików czekających na odpowiedź; **Zobacz** otwiera stronę.

Typ niektórych plików S.O.K może tylko przypuszczać, na przykład obrazu dysku (gra czy film?) albo filmu wśród odcinków (dodatek?). Są wymienione pod typami, z podaniem powodu: należy wybrać ich typ i kliknąć **Dodaj**.

Po prawej **Twoja biblioteka** liczy, co zawierają Twoje foldery docelowe, i mówi, jak poszło ostatnie sprawdzenie; **Zobacz** otwiera [Bibliotekę](/pl/guide/library). **Twoje dyski** pokazuje zajęte i wolne miejsce na każdym dysku komputera. Pasek przypomina ostatnie porządki, z przyciskiem **Cofnij te porządki**.

### Uporządkuj wszystko

Gdy pliki są rozpoznane, **Uporządkuj wszystko** porządkuje wszystko, co jest Gotowe, na każdej stronie, za jednym razem. Skrót działa na każdej stronie: <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>R</kbd> na Macu, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> w Windows i Linuksie.

Strona główna najpierw wymienia, co zostanie uporządkowane, typ po typie: każdy element trafia do folderu docelowego swojego typu, a **Twoje dyski** pokazuje, ile miejsca zostanie na każdym dysku. Nic się nie rusza przed kliknięciem **Uporządkuj**. Porządkowane są tylko pliki Gotowe: te, które czekają na odpowiedź, zostają na miejscu, podobnie jak typ bez folderu docelowego.

Porządkowanie idzie typ po typie, a w tym czasie można przejść na inną stronę. Na końcu każdy typ jest osobnym porządkowaniem w [Historii](/pl/guide/history), które można cofnąć osobno; **Zobacz, co czeka** otwiera to, co wciąż wymaga odpowiedzi.

## Pierwsze porządki

Najszybciej można zobaczyć S.O.K w działaniu na przykładzie serialu:

1. Otworzyć **Seriale**.
2. Upuścić folder z odcinkami w oknie albo kliknąć **Wybierz folder**. S.O.K grupuje odcinki według serialu i wyszukuje każdy serial.
3. Kliknąć **Zmień folder** na dole i wybrać, dokąd trafiają seriale. Tam powstanie biblioteka. Można go też ustawić raz na zawsze w [Ustawienia → Miejsca docelowe](/pl/guide/settings#miejsca-docelowe).
4. Sprawdzić nowe nazwy na liście, a potem kliknąć **Uporządkuj odcinki** (<kbd>Cmd</kbd>+<kbd>R</kbd> na Macu, <kbd>Ctrl</kbd>+<kbd>R</kbd> w Windows i Linuksie).

Nie ma potwierdzenia: porządkowanie można zatrzymać przyciskiem **Zatrzymaj** i cofnąć. Na końcu strona pokazuje, ile plików uporządkowano, z przyciskami **Otwórz folder** i **Cofnij porządkowanie**: pliki wracają dokładnie tam, gdzie były.

> **Ważne:** domyślnie pliki są **przenoszone**: opuszczają folder źródłowy i trafiają do miejsca docelowego. Aby zachować oryginały, należy wybrać **Twarde dowiązanie** lub **Kopiuj** w [Ustawienia → Zachowanie](/pl/guide/settings#zachowanie). Porządki można cofnąć na stronie [Historia](/pl/guide/history), o ile pliki nie zostały w międzyczasie przeniesione.

## Co dalej

- [Seriale](/pl/guide/tv-shows): seriale, sezony i odcinki
- [Filmy](/pl/guide/movies): zmiana nazw całego folderu filmów naraz
- [Muzyka, książki i gry](/pl/guide/music-books-games)
- [Sprawdzanie biblioteki](/pl/guide/library): brakujące odcinki, duplikaty, nazwy do poprawy
- [Historia i cofanie](/pl/guide/history): przywracanie plików, którym zmieniono nazwy
- [Ustawienia](/pl/guide/settings): miejsca docelowe, nazwy plików, źródła, motyw i język
- [FAQ i rozwiązywanie problemów](/pl/guide/faq)
