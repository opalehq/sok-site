---
title: Ustawienia
description: Miejsca docelowe, nazwy plików, źródła i klucze API, motyw, język, zachowanie i formaty wejściowe.
order: 5
---

Należy kliknąć koło zębate w prawym górnym rogu okna. Ustawienia mieszczą się na jednej stronie podzielonej na sekcje: **Miejsca docelowe**, **Nazwy plików**, **Źródła**, **Wygląd**, **Zachowanie**, **Narzędzia**, **Biblioteka**, **Muzyka**, **Książki**, **Formaty wejściowe** i **O aplikacji**. Każda zmiana jest zapisywana od razu: nie ma przycisku *Zapisz*.

Po prawej **podgląd na żywo** pokazuje przykładowy plik przed i po, z edytowanym właśnie modelem nazwy.

## Miejsca docelowe

Folder każdej z bibliotek: **Filmy**, **Seriale**, **Muzyka**, **Książki**, **Komiksy** i **Gry**. Przycisk **Zmień** pozwala go wybrać.

Każda strona zaczyna od swojego miejsca docelowego; mimo to można tam wybrać inne przyciskiem **Zmień folder**. Seriale trafiają do filmów, dopóki nie mają własnego folderu, a komiksy i mangi trafiają do książek, dopóki **Komiksy** jest puste.

## Nazwy plików

Określa, jak zmieniane są nazwy plików. Kliknięcie wiersza pozwala edytować jego model: słowa w nawiasach klamrowych są zastępowane informacjami o multimediach, a zmienne danego typu są wymienione pod polem. Podgląd po prawej podąża za tym, co jest wpisywane. Model jest zapisywany, gdy pole traci fokus, i tylko jeśli można go użyć (zamknięte nawiasy, wyłącznie zmienne jego typu).

| Multimedia | Format domyślny | Dostępne zmienne |
| --- | --- | --- |
| **Filmy** | `{title} ({year})` | `{title}`, `{year}`, `{quality}` |
| **Seriale** | `{title} S{season}E{episode} {episode_title}` | `{title}`, `{season}`, `{episode}`, `{episode_title}`, `{season_num}`, `{episode_num}` |
| **Muzyka** | `{artist} - {album}/{track} - {title}` | `{artist}`, `{album}`, `{track}`, `{title}`, `{year}` |
| **Książki** | `{author}/{series}/{series_number} - {title}` | `{author}`, `{title}`, `{year}`, `{series}`, `{series_number}` |
| **Komiksy** | `{series}/{series} - T{volume} - {title}` | `{series}`, `{volume}`, `{title}`, `{author}`, `{year}` |
| **Gry** | `{title} {tags}` | `{title}`, `{year}`, `{platform}`, `{tags}` |

**Przykłady:**

- `{title} - S{season}E{episode} - {episode_title}` daje `Breaking Bad - S01E01 - Pilot.mkv`
- `{title} ({year}) [{quality}]` daje `Inception (2010) [1080p].mkv`
- `{artist}/{year} - {album}/{track}. {title}` daje `Daft Punk/2001 - Discovery/01. One More Time.mp3`

W formatach muzyki, książek i komiksów każdy `/` tworzy folder. Wartość, której plik nie ma, jest usuwana razem z otoczeniem: bez roku `{title} ({year})` daje `Tytuł`. `{season_num}` i `{episode_num}` nie są uzupełniane zerem (`1` zamiast `01`). `{series}` i `{series_number}` pochodzą z nazwy książki albo z samego pliku (zob. [Książki → Serie](/pl/guide/music-books-games#serie)). **Układ** wybiera między **Według serii**, formatem powyżej (domyślnie w nowej instalacji), a **Według autora**, czyli `{author} - {title} ({year})` we własnym folderze. `{tags}` to tagi pierwotnej nazwy gry, na przykład `(USA) (Rev 1)`.

Znaki zabronione przez Windows w nazwach plików (`< > : " / \ | ? *`) są usuwane.

## Źródła

Bazy danych online, które przeszukuje S.O.K, według typu multimediów (filmy i seriale, muzyka, książki, komiksy i mangi, gry, plakaty i okładki).

Dla typu z kilkoma usługami pierwszy wiersz, **Szukane najpierw**, je wymienia: kliknięcie jednej sprawia, że jest przeszukiwana jako pierwsza. Dalej każda usługa ma wiersz ze swoim stanem:

| Stan | Usługi | Co należy zrobić |
| --- | --- | --- |
| **Wbudowany klucz** | TMDB, TVDB, Fanart.tv | Nic. Klucz jest dołączony; mimo to można podać własny. |
| **Bezpłatne** | Deezer, MusicBrainz, Google Books, Open Library, AniList | Nic. |
| **Do skonfigurowania** | OMDb, Last.fm, Comic Vine, RAWG | Dodać bezpłatny klucz osobisty (zob. niżej). Stan zmienia się wtedy na **Twój klucz**. |
| **Nie połączono** | Spotify, IGDB | Połączyć konto (zob. niżej). Stan zmienia się wtedy na **Połączono**. |

Stan pojawia się w kolorze ostrzeżenia, gdy usługa szukana najpierw wciąż potrzebuje klucza.

### Dodawanie klucza osobistego

1. Kliknąć wiersz usługi, a potem **Pobierz**: S.O.K otwiera stronę, na której można utworzyć bezpłatny klucz.
2. Skopiować klucz i wkleić go w pole. Jest zapisywany po naciśnięciu <kbd>Enter</kbd> lub opuszczeniu pola; wyczyszczenie pola usuwa klucz.

### Łączenie konta

1. Kliknąć wiersz Spotify lub IGDB, a potem **Połącz**.
2. S.O.K prosi o klucz API (i sekret, jeśli usługa go wymaga) i może otworzyć stronę usługi, aby go utworzyć.
3. Gdy się uda, stan zmienia się na *Połączono*. **Rozłącz** usuwa połączenie.

> Klucze są zapisywane w postaci zaszyfrowanej na komputerze.

## Wygląd

- **Motyw**: **Ciemny**, **Jasny** lub **Systemowy** (domyślny), który podąża za jasnym lub ciemnym trybem komputera.
- **Język**: English, Français, Deutsch, Español, Italiano, Português, Русский, Polski. Język określa też słowa w nazwach folderów (*Sezon*, *Season*, *Saison*...).

## Zachowanie

| Opcja | Działanie |
| --- | --- |
| **Tryb plików** | **Przenieś** (domyślny): pliki opuszczają folder źródłowy. **Twarde dowiązanie**: oryginał zostaje na miejscu, więc torrenty dalej są udostępniane, bez zajmowania dodatkowego miejsca; miejsce docelowe musi być na tym samym dysku. **Kopiuj**: oryginał zostaje, a kopia zajmuje miejsce drugi raz. |
| **Utwórz brakujące foldery** | Tworzy foldery serialu i sezonu w miejscu docelowym, gdy ich nie ma. |
| **Pobierz plakaty** | Po porządkowaniu zapisuje plakat lub okładkę każdego elementu tam, gdzie szukają ich Plex, Jellyfin i Kodi: `Film (Rok)-poster.jpg` obok filmu, `poster.jpg` w folderze serialu, `cover.jpg` w folderze albumu lub książki. Istniejący już obraz zostaje zachowany. Gry nie dostają żadnego. Domyślnie wyłączone. |
| **Kopia zapasowa przed zmianą nazwy** | Jeśli w miejscu docelowym istnieje już plik o tej samej nazwie, przed jego zastąpieniem zachowuje kopię z rozszerzeniem `.backup`. |
| **Pomiń duplikaty** | Jeśli w miejscu docelowym istnieje już plik o tej samej nazwie, zostawia plik źródłowy na miejscu zamiast go zastępować. |
| **Przenoś napisy razem z filmami** | Napisy filmu są przemianowywane i przenoszone razem z nim. Domyślnie włączone. Zob. niżej. |
| **Loguj operacje** | Zapisuje każde przeniesienie w pliku dziennika. |

### Napisy

Gdy **Przenoś napisy razem z filmami** jest włączone, plik napisów (`.srt`, `.ass`, `.ssa`, `.sub`, `.idx`, `.vtt`) nazwany jak jego film podąża za nim, z podanym przez siebie językiem: `Film.pl.srt` staje się `Dune (2021).pl.srt`, `Film.en.forced.srt` staje się `Dune (2021).en.forced.srt`.

Gdy nazwa nie podaje języka, S.O.K czyta tekst napisów i dodaje ich język, tylko gdy jest go pewny: `Film.srt` napisany po polsku staje się `Dune (2021).pl.srt`.

Napisy z folderu **`Subs`** (lub `Subtitles`) obok filmu również za nim podążają: te z `Subs/<nazwa odcinka>/` dla odcinka, te bezpośrednio w `Subs/` dla filmu, który jest sam w swoim folderze. Dostają nazwę według swojego języka, `2_English.srt` staje się `Dune (2021).en.srt`, i są numerowane, gdy dwa mają ten sam (`Dune (2021).en.2.srt`).

## Narzędzia

**MKVToolNix** odczytuje rozdzielczość i kodek wideo, którego nazwa nic nie mówi, aby porównać dwie wersje filmu lub odcinka (zob. [Filmy → Już w bibliotece](/pl/guide/movies#już-w-bibliotece)). S.O.K szuka go sam; jeśli go nie znajdzie, należy kliknąć **Wybierz mkvmerge**. Bez niego jakość jest odczytywana tylko z nazwy pliku. Jest bezpłatny na [mkvtoolnix.download](https://mkvtoolnix.download).

## Biblioteka

- **Dni w koszu**: 7, 30 (domyślnie) lub 90. Jak długo plik wysłany do kosza S.O.K przez poprawkę [sprawdzania biblioteki](/pl/guide/library) albo lepszą wersję tam zostaje, aby można go było przywrócić.
- **Sprawdzaj bibliotekę przy uruchomieniu**: gdy ostatnie sprawdzenie ma ponad tydzień. Domyślnie wyłączone: S.O.K sprawdza tylko na żądanie, z [Biblioteki](/pl/guide/library).

## Muzyka

- **Zastępuj lepszą wersją**: album w FLAC zastępuje ten sam album w MP3 albo w FLAC o niższej rzeczywistej jakości po kliknięciu **Zastąp**. Domyślnie wyłączone: zostają oba.
- **Wykrywaj podejrzane FLAC**: czyta dźwięk utworów bezstratnych i oznacza te, które prawdopodobnie powstały ze skompresowanego pliku. Domyślnie włączone.
- **Zapisuj informacje w utworach** oraz **Zastępuj istniejące informacje**: zob. [Muzyka → Tagi i okładka](/pl/guide/music-books-games#tagi-i-okładka). Domyślnie wyłączone i niemożliwe przy twardych dowiązaniach.

## Książki

- **Zapisuj serię w plikach** oraz **Zastępuj istniejące informacje**: zob. [Książki → Komiksy i mangi](/pl/guide/music-books-games#komiksy-i-mangi). Domyślnie wyłączone i niemożliwe przy twardych dowiązaniach.

## Formaty wejściowe

Opisuje, jak nazywają się **Państwa** pliki, aby S.O.K odczytywał nazwy, których nie zna. Należy używać zmiennych z nazw plików:

1. Wybrać **Rodzaj** (Serial TV, Film, Muzyka, Książka, Gra).
2. Wpisać wzorzec, na przykład `{artist} - {year} - {album} - {track} - {title}`, i kliknąć **Dodaj**.
3. Sprawdzić go: wkleić nazwę pliku z rozszerzeniem w pole poniżej. S.O.K pokazuje, co odczytuje i którego wzorca użył.

Własne wzorce są sprawdzane przed formami, które S.O.K już zna, wymienionymi pod polem (*Domyślnie rozpoznawane*).

- Spacje, kropki i podkreślenia to ten sam separator: `{title} {year}` odczytuje też `The.Matrix.1999`.
- `{ignore}` pomija część nazwy, na przykład jakość lub grupę wydającą: `{title} {year} {ignore}` odczytuje `Dune.2021.1080p.BluRay-GROUP`.
- `{year}` przyjmuje cztery cyfry, a numery sezonu, odcinka, utworu i płyty przyjmują cyfry.
- Wzorzec serialu TV wymaga `{episode}`, pozostałe `{title}`.

Film odczytany przez wzorzec serialu TV liczy się na stronie głównej jako odcinek, a odczytany przez wzorzec filmu jako film.

## O aplikacji

- **Wersja**: używana wersja.
- **Sprawdź aktualizacje**: przy uruchomieniu S.O.K informuje, gdy dostępna jest nowa wersja. W Linuksie może zastąpić AppImage nową wersją i uruchomić się ponownie.
- **Discord Rich Presence**: pokazuje w profilu Discord, co dzieje się w S.O.K.
- **Resetuj ustawienia**: przywraca każde ustawienie do wartości domyślnej, po potwierdzeniu.
