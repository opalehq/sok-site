---
title: Sprawdzanie biblioteki
description: Znajdź to, czego brakuje w bibliotece, jej duplikaty i nazwy do poprawy, i popraw je za jednym razem.
order: 6.5
---

**Biblioteka** przegląda Twoje foldery docelowe, czyli bibliotekę zbudowaną przez S.O.K, i wymienia to, na co warto spojrzeć: brakujące odcinki, duplikaty, nazwy niezgodne z Twoim formatem. Odczytuje nazwy i rozmiary plików, a z niektórych dźwięk lub jakość: żaden plik nie jest zmieniany. Nic się nie rusza przed kliknięciem **Popraw**, a każdą poprawkę można cofnąć.

## Sprawdzanie biblioteki

Należy kliknąć półki w prawym górnym rogu okna, a potem **Sprawdź teraz**. Sprawdzanie czyta foldery, potem pyta usługi online, czego brakuje w serialach i albumach, a na końcu czyta dźwięk plików FLAC. W tym czasie można przejść na inną stronę albo kliknąć **Zatrzymaj**.

S.O.K sprawdza bibliotekę raz sam, gdy zostanie wybrany pierwszy folder docelowy. Potem sprawdza na żądanie albo przy uruchomieniu, gdy ostatnie sprawdzenie ma ponad tydzień, jeśli **Sprawdzaj bibliotekę przy uruchomieniu** jest włączone w [Ustawienia → Biblioteka](/pl/guide/settings#biblioteka).

Strona główna pokazuje w **Twoja biblioteka**, co zawiera biblioteka, i ile punktów zostawiło ostatnie sprawdzenie do obejrzenia.

## Co znajduje

| Punkt | Co oznacza |
| --- | --- |
| **Brakujące odcinki** | Tylko odcinki, które już wyemitowano, w sezonach, które są w bibliotece, bez odcinków specjalnych. |
| **Brakujące utwory** | Albumu znanego z pewnością. Przy różniących się wydaniach S.O.K nic nie mówi. |
| **Brakujące tomy** | Serii książek lub komiksów, tylko między pierwszym a ostatnim tomem: S.O.K nie wie, gdzie seria się kończy. |
| **Duplikaty** | Ten sam film, odcinek, utwór lub książka dwa razy. S.O.K zachowuje najlepszą jakość (rozdzielczość, kodek i HDR, źródło; FLAC przed MP3) albo pozwala wybrać. Dwie edycje lub dwie części filmu nie są duplikatami. |
| **Nazwy do poprawy** | Plik, którego nazwa nie jest zgodna z Twoim [formatem](/pl/guide/settings#nazwy-plików), z nową nazwą do nadania. Odcinek bez numeru dostaje nazwę znalezioną w TMDB, gdy nie ma żadnych wątpliwości. |
| **Złe foldery sezonów** | Odcinek w folderze innego sezonu. |
| **Puste foldery** | Folder pusty albo zawierający tylko pliki pomocnicze, bez multimediów. |
| **Podejrzane FLAC** | Utwory prawdopodobnie powstałe ze skompresowanego pliku (MP3, AAC…). Tylko informacja: nic się nie rusza. |
| **Do rozpoznania** | Serial lub album, którego S.O.K nie jest pewny. Wystarczy wybrać go raz: S.O.K go zapamiętuje i od razu porównuje. Nie ma go na liście? Można go wyszukać ręcznie: po wykonawcy i albumie albo po tytule serialu. |

S.O.K niczego nie pobiera: brakujący odcinek lub utwór to przypomnienie. Gdy folderu docelowego nie ma (odłączony dysk), sprawdzanie to mówi i pomija jego multimedia, zamiast uznać, że wszystkich brakuje.

## Poprawianie

Punkty są posortowane według tego, czego potrzebują: **Gotowe** (S.O.K wie, co zrobić), **Do wyboru**, **Do rozpoznania**, **Dla info** i **Pominięte**. Kliknięcie punktu pokazuje go na scenie, a potem:

- **Popraw** załatwia za jednym razem każdy punkt Gotowy;
- **Zostaw tak** wyłącza punkt z kolejnych sprawdzeń; **Pokaż ponownie** go przywraca.

Każda poprawka trafia do [Historii](/pl/guide/history) i można ją stamtąd cofnąć. Duplikat, zastąpiony plik czy folder plików pomocniczych nigdy nie znika bezpowrotnie: trafia do **kosza S.O.K**, ukrytego folderu `.sok-trash` na tym samym dysku, który domyślnie jest opróżniany po 30 dniach (7, 30 lub 90 dni w [Ustawienia → Biblioteka](/pl/guide/settings#biblioteka)). Do tego czasu cofnięcie poprawki go przywraca.

## W S.O.K Server

Serwer ma to samo sprawdzanie, pod przyciskiem **Biblioteka** w nagłówku. W [Ustawienia → Biblioteka](/pl/guide/server#ustawienia) opcja **Sprawdzaj bibliotekę co tydzień** uruchamia je w nocy, tydzień po ostatnim sprawdzeniu, gdy nic innego nie działa; jest domyślnie włączona i tylko raportuje. Zob. [S.O.K Server](/pl/guide/server#sprawdzanie-biblioteki). Serwer pokazuje też całą bibliotekę w postaci plakatów, pozwala ręcznie zmieniać nazwy plików i dodaje napisy.
