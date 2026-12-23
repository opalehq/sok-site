---
title: Seriale
description: Zmiana nazw odcinków i porządkowanie ich w folderach serialu i sezonu.
order: 2
---

Strona **Seriale** bierze odcinki, jednego serialu lub kilku, i tworzy z nich bibliotekę uporządkowaną według serialu i sezonu.

## Zanim Państwo zaczną

S.O.K znajduje numer sezonu i odcinka w każdej nazwie pliku. Najczęstsze zapisy to:

| Zapis | Przykład |
| --- | --- |
| `S01E02` | `breaking.bad.s01e02.720p.mkv` |
| `1x02` | `Breaking Bad 1x02.mkv` |
| `Season 1 Episode 2` | `Breaking Bad Season 1 Episode 2.mkv` |

Plik, którego nazwy S.O.K nie umie odczytać, można opisać w [Ustawienia → Formaty wejściowe](/pl/guide/settings#formaty-wejściowe).

Dla odcinka bez numeru, który już jest w bibliotece, na przykład `Sezon 2/05 - Tytuł.mkv`, [sprawdzanie biblioteki](/pl/guide/library) szuka go w TMDB i proponuje nazwę.

**Obsługiwane formaty:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Krok po kroku

### 1. Dodanie odcinków

Jeden lub kilka folderów należy upuścić w oknie albo kliknąć **Wybierz folder**. S.O.K zagląda też do podfolderów. Grupuje odcinki według serialu, więc folder pobranych plików z kilkoma serialami nie stanowi problemu: zdanie pod tytułem mówi wtedy *W 2 serialach.*

### 2. Sprawdzenie każdego serialu

Każdy serial to jeden wiersz: plakat, tytuł, sezony i liczba odcinków (*Sezon 1 · 3 odcinki*). Pod wybranym serialem widać jego odcinki z nową nazwą (*S01E01 Pilot*) i tym, czym był każdy plik.

Scena pokazuje plakat serialu i dla każdego sezonu jeden kwadrat na odcinek: posiadane odcinki są podświetlone, na przykład *Znaleziono 3 z 7 odcinków*.

Jeśli S.O.K nie jest pewny serialu albo nic nie znalazł, scena pyta **Który to serial?** Należy wpisać tytuł i kliknąć właściwy wynik (rok pomaga odróżnić remaki). **To nie to** ponownie wyszukuje błędny serial, a **Zostaw ten plik** usuwa go z listy: jego pliki zostają na miejscu.

### 3. Wybór miejsca docelowego

Miejsce docelowe seriali to to z [Ustawienia → Miejsca docelowe](/pl/guide/settings#miejsca-docelowe), zwykle główny folder biblioteki seriali (na przykład `D:\Multimedia\Seriale`). Aby je zmienić, należy kliknąć **Zmień folder** na dole.

### 4. Porządkowanie

Należy kliknąć **Uporządkuj odcinki** (<kbd>Cmd</kbd>+<kbd>R</kbd> na Macu, <kbd>Ctrl</kbd>+<kbd>R</kbd> w Windows i Linuksie). Nie ma potwierdzenia: lista pokazuje każdy przenoszony plik, a **Zatrzymaj** zatrzymuje po bieżącym pliku. Na końcu **Cofnij porządkowanie** odkłada każdy plik tam, gdzie był.

## Wynik

Przy domyślnych ustawieniach powstaje:

```text
Seriale/
└── Breaking Bad/
    ├── Sezon 1/
    │   ├── Breaking Bad S01E01 Pilot.mkv
    │   └── Breaking Bad S01E02 Ptaszek w klatce.mkv
    └── Sezon 2/
        └── ...
```
Słowo *Sezon* zależy od języka aplikacji (*Season*, *Saison*…). Gdy serial ma już w swoim folderze foldery sezonów, nowy sezon dostaje nazwę w tym samym stylu: `Sezon 05` obok `Sezon 01`.

Format nazw można zmienić w [Ustawienia → Nazwy plików](/pl/guide/settings#nazwy-plików). Każde porządkowanie widać na stronie [Historia](/pl/guide/history).


## Odcinki już w bibliotece

Podobnie jak przy filmach, S.O.K porównuje odcinek, który biblioteka już ma, z nowym i zastępuje go tylko lepszą wersją, po kliknięciu **Zastąp** (zob. [Filmy → Już w bibliotece](/pl/guide/movies#już-w-bibliotece)). Paczka sezonu jest oceniana odcinek po odcinku: wiersz mówi na przykład *2 nowe · 1 już jest*, a **Zastąp** porządkuje nowe i lepsze odcinki, a pozostałe zostawia.
