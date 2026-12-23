---
title: Historia i cofanie
description: Przegląd wykonanych zmian nazw i przywracanie plików na miejsce.
order: 6
---

S.O.K pamięta 100 ostatnich porządków. Każde można cofnąć, w całości lub plik po pliku.

## Zaraz po porządkowaniu

Na końcu porządkowania strona ma przycisk **Cofnij porządkowanie**. Po jego kliknięciu pliki wracają do swojego folderu, ze starą nazwą. Wracają też na listę: można wybrać inne dopasowanie i uporządkować je ponownie.

Strona główna również przypomina ostatnie porządki na pasku, z przyciskiem **Cofnij te porządki**.

## Strona Historia

Należy kliknąć zegar w prawym górnym rogu okna (na Macu także **Widok → Historia** lub <kbd>Cmd</kbd>+<kbd>Y</kbd>). Porządki są pogrupowane według dni (dziś, wczoraj, wcześniej w tym miesiącu); starsze miesiące są zwinięte, każdy w jeden wiersz. Każdy wiersz podaje godzinę, okładki, co uporządkowano (*Uporządkowano 5 plików*), skąd i dokąd, oraz rozmiar.

Kliknięcie porządkowania pokazuje je na scenie: skąd pochodziło i dokąd trafiło, sposób przeniesienia (przeniesione, twarde dowiązania lub skopiowane), rozmiar i jego pliki, każdy z tym, czym **było**. Wskazanie ścieżki pozwala odczytać ją w całości.

- **Cofnij** przywraca wszystkie pliki porządkowania, po potwierdzeniu.
- Przycisk obok pliku (**Przywróć ten plik**) przywraca tylko ten plik. Gdy porządkowanie ma wiele plików, kliknięcie *i N innych plików* wyświetla je wszystkie.
- **Otwórz folder** pokazuje, dokąd trafiły pliki.
- Porządkowanie, w którym jest **Podejrzany FLAC**, mówi o tym w swoim wierszu i pokazuje te utwory jako pierwsze.
- Cofnięte porządkowanie jest oznaczone *Cofnięto*, a *Częściowo cofnięto*, gdy wróciła tylko część plików. Jeśli od tego czasu pliki zostały przeniesione, wiersz to podaje.
- **Wyczyść historię**, na dole, zapomina wszystkie porządki, po potwierdzeniu. Pliki zostają na miejscu, ale porządków nie da się już cofnąć.

## Co robi cofnięcie

- Każdy plik wraca do starego folderu, ze starą nazwą. Jego napisy wracają razem z nim.
- Plik uporządkowany przez **twarde dowiązanie** lub **kopię** jest usuwany, jeśli oryginał nadal istnieje: oryginał nigdy się nie ruszył.
- Jeśli porządkowanie zastąpiło plik, a *Kopia zapasowa przed zmianą nazwy* była włączona, zastąpiony plik zostaje przywrócony.
- Plakaty i okładki zapisane przez porządkowanie są usuwane, gdy wszystkie ich pliki wrócą. Obrazy, które już były, nigdy nie są ruszane.
- Foldery utworzone przez porządkowanie są usuwane, jeśli zostaną puste.
- Plik zastąpiony przez lepszą wersję albo wysłany do kosza S.O.K przez poprawkę [sprawdzania biblioteki](/pl/guide/library) wraca z kosza, o ile kosz nie został opróżniony.

Cofnięcie **nigdy nie zastępuje pliku**. Plik zostaje na miejscu i pojawia się w komunikacie z podaniem powodu, gdy:

- został **przeniesiony lub usunięty** po porządkowaniu;
- **inny plik ma jego starą nazwę** w starym folderze.

Należy samodzielnie przenieść lub przemianować ten plik, a następnie ponownie kliknąć **Cofnij**: pliki, które już wróciły, są pomijane.
