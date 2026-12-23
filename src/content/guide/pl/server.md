---
title: S.O.K Server
description: Instalacja S.O.K na serwerze NAS lub serwerze domowym z Dockerem i porządkowanie pobranych plików ze strony internetowej.
order: 7
---

S.O.K Server to ten sam silnik co aplikacja, w obrazie Dockera z interfejsem webowym. Można go zainstalować na serwerze NAS lub serwerze domowym, wskazać mu foldery pobranych plików i porządkować je z dowolnej przeglądarki, na komputerze, tablecie czy telefonie: rozpoznaje każdy plik, pokazuje nowe nazwy i porządkuje wszystko naraz albo wiersz po wierszu. Może też [sam porządkować nowe pobrane pliki](#automatyczne-sortowanie) i powiadamiać Discord, Jellyfin lub Plex.

Domyślnie używa **twardych dowiązań**: plik z nową nazwą i pobrany plik to ten sam plik na dysku, więc torrenty dalej są udostępniane, nie zajmując dodatkowego miejsca.

**[Wypróbuj demo](/demo?lang=pl)**: prawdziwy interfejs w przeglądarce, z przykładową biblioteką. Nic do instalowania, a żaden plik nie zmienia nazwy.

## Instalacja

S.O.K Server działa na każdym komputerze z Dockerem, na Intel/AMD i ARM (`amd64`, `arm64`). Należy utworzyć plik `docker-compose.yml`:

```yaml
services:
  sok-server:
    image: ghcr.io/opalehq/sok-server:latest
    container_name: sok-server
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Europe/Warsaw
    volumes:
      - /srv/sok/config:/config
      - /mnt/storage:/data
    ports:
      - 8080:8080
    restart: unless-stopped
```

Następnie uruchomić go poleceniem `docker compose up -d` i otworzyć `http://<adres-serwera>:8080`.

| Ustawienie | Do czego służy |
| --- | --- |
| `/config` | Ustawienia, baza danych, historia i dzienniki. Najlepiej trzymać je na dysku z kopią zapasową. |
| `/data` (lub dowolny folder) | Pobrane pliki i biblioteka, tak jak widzi je serwer. |
| `PUID`, `PGID` | Użytkownik i grupa, z którymi działa serwer: do nich należą tworzone pliki. Warto użyć tych samych co użytkownik NAS (`id` w terminalu). |
| `TZ` | Strefa czasowa, dla wyświetlanych dat. |
| `8080:8080` | Port interfejsu. Zmiana pierwszej liczby pozwala użyć innego. |

### Jeden wspólny folder nadrzędny, dla twardych dowiązań

Twarde dowiązanie działa tylko **w obrębie jednego montowania**. Jeśli pobrane pliki są w `/mnt/storage/downloads`, a biblioteka w `/mnt/storage/media`, należy zamontować `/mnt/storage` jeden raz (`/mnt/storage:/data`), a w ustawieniach użyć `/data/downloads` i `/data/media`.

Osobne montowanie (`/mnt/storage/downloads:/downloads` i `/mnt/storage/media:/media`) tworzy dwa montowania: twarde dowiązania między nimi się nie udają, nawet na tym samym dysku. Ustawienia sygnalizują to przed jakąkolwiek zmianą nazw.

## Pierwsza wizyta

Kreator zadaje po jednym pytaniu:

1. **Konto**: nazwa i hasło o długości co najmniej 8 znaków. To jedyne konto serwera, do logowania z dowolnego urządzenia.
2. **Pobrane**: foldery, do których klient torrentów lub Usenetu zapisuje pobrane pliki, tak jak widzi je serwer (`/data/downloads`, a nie ścieżka NAS). Wybiera się je spośród folderów serwera.
3. **Biblioteka**: dokąd trafia każdy typ (filmy, seriale, muzyka, książki, gry). Kliknięcie folderu pozwala go zmienić; typ, którego się nie ma, może zostać bez folderu.
4. **A oryginał**: **jako twarde dowiązania** (domyślnie), **jako kopie** albo **przeniesione**.
5. **Porządkować samodzielnie**: tak lub nie, i jak często (zob. [Automatyczne sortowanie](#automatyczne-sortowanie)).

**Gotowe** podsumowuje następnie, dokąd trafiają pliki, a **Uruchom pierwszą analizę** otwiera interfejs. Wszystko można później zmienić w ustawieniach.

Interfejs przyjmuje język przeglądarki. Sesja w tej przeglądarce trwa 30 dni. Po 5 błędnych hasłach kolejne próby czekają 30 sekund.

**Zapomniane hasło?** Należy dodać `SOK_RESET_PASSWORD=1` i nowe hasło w `SOK_PASSWORD` do sekcji `environment` pliku compose i ponownie uruchomić kontener (`docker compose up -d`). Po zalogowaniu nowym hasłem trzeba usunąć obie linie. Ustawienia, historia i wybory zostają zachowane.

## Interfejs

U góry, jak w aplikacji: sześcian prowadzi do **Analizy**, dalej **Filmy**, **Seriale**, **Muzyka**, **Książki** i **Gry**, każda z liczbą plików do uporządkowania. Po prawej **Historia**, **Ustawienia** i przycisk wylogowania. Na telefonie zastępuje je menu.

## Analiza pobranych plików

Na stronie **Analiza** należy kliknąć **Analizuj**. S.O.K sortuje pliki z folderów źródłowych według typu, a potem wyszukuje każdy z nich; postęp widać na żywo, a w tym czasie można zmienić stronę.

Strona pokazuje następnie, ile plików jest do uporządkowania, z jednym wierszem na typ: ile jest rozpoznanych, do wyboru i nieznalezionych, oraz **Zobacz**, aby otworzyć jego ekran. Po prawej foldery źródłowe i **Twoje dyski**, z zajętym i wolnym miejscem.

**Do sprawdzenia** wymienia pliki, których typ jest tylko przypuszczeniem (obraz dysku, film wśród odcinków…), z podaniem powodu: należy kliknąć właściwy typ. Plik trafia na swój ekran i jest od razu wyszukiwany, a kolejne analizy to zapamiętują.

Każda nowa analiza zachowuje dokonane wybory: dopasowanie, tekst wyszukiwania i miejsce docelowe ponownie znalezionego wiersza.

## Sprawdzanie i porządkowanie

Każdy typ ma swój ekran: zdanie (*9 filmów do uporządkowania.*), filtry (**Wszystkie**, **Gotowe**, **Do wyboru**, **Nieznalezione**) i listę. Każdy wiersz ma plakat, znaleziony tytuł, to, czym plik **było**, i wskaźnik z pięcioma kreskami pokazujący, na ile S.O.K jest pewny. Serial to jeden wiersz z odcinkami; ponowne kliknięcie zwija je lub rozwija.

Kliknięcie wiersza pokazuje go na scenie po prawej: plakat, rozmiar, tryb plików, bazę, która go rozpoznała, i to, dokąd **trafi**. Gdy typ ma kilka folderów docelowych, należy kliknąć ten, do którego ma trafić.

| Stan | Znaczenie |
| --- | --- |
| **Gotowe** | Pewne dopasowanie: zgadzają się tytuł i rok (lub autor, wykonawca). |
| **Do wyboru** | Pasuje kilka wyników albo czeka pytanie (folder serialu, język ścieżki). Scena pokazuje wyniki z plakatami: należy kliknąć właściwy. |
| **Nieznalezione** | Nic nie znaleziono. Można wyszukać inny tytuł na scenie albo zostawić plik na miejscu. |

**To nie to** na scenie ponownie wyszukuje błędny wiersz.

Przycisk **Uporządkuj filmy** (lub odcinki, utwory…) na dole porządkuje wszystkie gotowe wiersze. Aby uporządkować tylko niektóre, należy kliknąć wiersze z <kbd>Cmd</kbd> lub <kbd>Ctrl</kbd> (<kbd>Shift</kbd> dla zakresu, długie przytrzymanie na telefonie), a potem **Uporządkuj zaznaczenie**. Wiersz pod przyciskiem podaje tryb plików i to, dokąd trafią pliki.

Przed rozpoczęciem serwer sprawdza miejsce na dyskach (zob. *Zostaw wolne na każdym dysku* w [Ustawieniach](#ustawienia)), a w trybie twardych dowiązań to, czy dowiązania mogą działać. Uporządkowane wiersze znikają z listy; plik, którego nie udało się uporządkować, zostaje w swoim wierszu z podaniem powodu. Na końcu **Cofnij to** przywraca pliki.

### Serial, który już jest w bibliotece

Gdy serial ma już folder w bibliotece seriali, jego nowe odcinki trafiają tam, nawet gdy folder nazywa się inaczej: S.O.K rozpoznaje go po identyfikatorze w nazwie lub w pliku `tvshow.nfo`, po miejscu, w które już wcześniej odłożył serial, albo po jednym z tytułów serialu (oryginalnym, w innym języku). Scena mówi, jak go znalazł i jakie sezony i odcinki już tam są. Folder nigdy nie zmienia nazwy, a nowy sezon dostaje nazwę w stylu pozostałych (`Sezon 05` obok `Sezon 01`).

Gdy serial ma kilka folderów, wiersz czeka: scena pyta **Do którego folderu?** Należy wybrać jeden albo **Nowy folder**.

### Napisy

Napisy podążają za swoim filmem (`Film.pl.srt` staje się `Dune (2021).pl.srt`), jak w aplikacji: także te z folderu `Subs`, a S.O.K czyta tekst napisów bez języka, aby go dodać (zob. [Ustawienia → Zachowanie](/pl/guide/settings#napisy)).

### Brakujące napisy

Przy włączonej opcji **Pobieraj brakujące napisy** w **Ustawienia → Napisy** S.O.K Server po każdym sortowaniu szuka na OpenSubtitles.com napisów, których brakuje filmowi, w wybranych językach. Bierze tylko napisy przygotowane do tej właśnie wersji filmu i nigdy w języku jego dźwięku. Klucz nie jest potrzebny; konto OpenSubtitles jest opcjonalne i daje więcej pobrań dziennie. Aby znaleźć właściwe napisy, S.O.K wysyła odcisk pliku wideo, nigdy samo wideo. Domyślnie wyłączone.

**Gdzie je umieścić** daje do wyboru **Obok wideo** (domyślnie) albo **W MKV**, dokąd trafiają też napisy dostarczone z filmem. Plik MKV jest wtedy zapisywany od nowa, więc nie działa to z twardymi dowiązaniami. Dla pojedynczego filmu lub odcinka **Dodaj napisy** na jego karcie w [bibliotece](#sprawdzanie-biblioteki) pokazuje istniejące napisy i dodaje te wybrane.

## Same pliki wideo

Trzy przełączniki w **Ustawienia → Zachowanie** zmieniają pliki wideo, tylko w trybie **Kopiuj** lub **Przenieś**: przy twardych dowiązaniach plik należy do torrenta i nie może się zmienić. Domyślnie są wyłączone.

### Konwertuj filmy do MKV

Pliki MP4, M4V, MOV, TS i AVI stają się plikami MKV podczas porządkowania. Zmienia się tylko kontener: jakość nie jest tracona. Nowy plik MKV jest sprawdzany (jego ścieżki i długość), zanim zajmie swoje miejsce; przy jakimkolwiek problemie oryginał pozostaje nietknięty, a plik zostaje w swoim wierszu. W trybie **Przenieś** oryginał jest usuwany, gdy MKV jest już na miejscu. AVI, w którym dźwięk rozjechałby się z obrazem, pozostaje plikiem AVI.

### Uzupełniaj języki ścieżek

Ścieżka audio lub napisów bez języka sprawia, że Jellyfin, Plex czy telewizor wybierają niewłaściwą. S.O.K odczytuje ścieżki plików wideo podczas analizy, a scena pokazuje **Audio bez języka** i **Napisy bez języka**. Po włączeniu przełącznika zapisuje języki, których jest pewny: z nazwy ścieżki (*Polish AC3 5.1*), z tekstu napisów albo, dla jedynej ścieżki audio, z nazwy pliku (`PL`, `VOSTFR`…) lub z oryginalnego języka filmu.

Kliknięcie **Audio bez języka** lub **Napisy bez języka** na scenie pokazuje każdą ścieżkę, to, co nadaje jej S.O.K i dlaczego, i pozwala samodzielnie wybrać jej język (dla serialu jeden wybór obowiązuje wszystkie odcinki). Wybory są zapisywane nawet przy wyłączonym przełączniku.

**Niepewny język** określa, co się dzieje, gdy ścieżka nie ma języka, którego S.O.K jest pewny: **Porządkuj mimo to** (domyślnie), **Czekaj na audio** lub **Czekaj na wszystko**. Czekający wiersz jest *do wyboru*: scena pyta **Jaki język?**, z przyciskami **Wybierz języki** i **Uporządkuj bez tych języków**.

### Zapisuj informacje w plikach

S.O.K zapisuje w pliku wideo informacje o filmie lub odcinku: tytuł, rok, reżyserów, gatunki, opis i plakat (dla odcinka serial, sezon, numer i tytuł odcinka). Odtwarzacz, Eksplorator Windows czy Finder pokazują wtedy prawdziwy tytuł i plakat zamiast nazwy pobranego pliku. Działa to z plikami MKV i MP4 i zastępuje już obecne informacje.

## Automatyczne sortowanie

S.O.K Server może zrobić to wszystko sam. W **Ustawienia → Automatyczne sortowanie** należy włączyć **Automatycznie sortuj nowe pliki**: najpierw pojawia się pytanie, bo gotowe wiersze będą porządkowane bez udziału użytkownika, także te już wyświetlane.

- Co **5 minut** (można zmienić, od 1 do 1440) serwer zagląda do folderów źródłowych.
- Plik jest brany, **gdy jego pobieranie się zakończy**: ma ten sam rozmiar co przy poprzednim sprawdzeniu. Pliki wciąż pobierane (`.part`, `.!qB`, `.crdownload`…) są pomijane.
- Klient torrent też może powiadomić S.O.K, że pobieranie się zakończyło: plik jest wtedy porządkowany od razu. Należy utworzyć klucz w **Sortuj zaraz po końcu torrenta** i skopiować pokazane polecenie do klienta.
- Nowe ukończone pliki uruchamiają analizę, a potem **gotowe** wiersze są porządkowane. Wiersze do wyboru, nieznalezione i pliki do sprawdzenia **czekają**, jak po kliknięciu **Analizuj**.
- Wiersz, który użytkownik sam uczyni gotowym (wybrany wynik, wybrany folder, podany język), jest porządkowany przy następnym sprawdzeniu, nawet bez nowego pliku.
- Strona Analiza pokazuje, że funkcja jest włączona, a ustawienia pokazują jej ostatnie sprawdzenie i to, co uporządkowała.

Wszystko, co porządkuje, jest w **Historii**, oznaczone jako uporządkowane przez automatyczne sortowanie, i da się cofnąć jak reszta.

## Już w bibliotece

Podobnie jak w aplikacji, S.O.K Server porównuje film lub odcinek, który biblioteka już ma, z nowym i zastępuje go tylko z pewnością lepszą wersją, po kliknięciu **Zastąp** (zob. [Filmy → Już w bibliotece](/pl/guide/movies#już-w-bibliotece)). Stara kopia trafia do kosza S.O.K, na tym samym dysku. Przy włączonym **Zastępuj lepszą wersję bez pytania**, w **Ustawienia → Automatyczne sortowanie**, automatyczne sortowanie zastępuje ją samo, gdy to pewne; w razie wątpliwości czeka na **Zastąp**. Domyślnie wyłączone.

Gdy kopia w bibliotece jest równie dobra lub lepsza, nowy plik zostaje na miejscu, pod filtrem **Pozostawione**. **Przenieś ten do kosza** wysyła go do kosza S.O.K, a Historia go przywraca.

## Seedbox

S.O.K Server może pobrać to, co jest gotowe na Twoim seedboksie, a potem uporządkować jak resztę. W **Ustawienia → Seedbox** należy włączyć **Pobieraj z seedboksa**, a potem podać:

- **Protokół**: **SFTP**, **FTPS** lub **FTP**. W FTP hasło przechodzi przez sieć jawnym tekstem: jeśli seedbox oferuje FTPS, warto go wybrać, to ten sam FTP, tylko szyfrowany;
- **Adres**, **Port**, **Użytkownika** i jego **Hasło** (albo **Klucz SSH** w SFTP, wklejony bez frazy hasła). Są zapisywane w postaci zaszyfrowanej;
- **Folder na seedboksie**, który ma być przeglądany, i **Miejsce na serwerze**: ten folder staje się źródłem. Najlepiej umieścić go na dysku biblioteki: porządkowanie jest wtedy zwykłym przeniesieniem;
- **Maksymalną prędkość** (puste: bez limitu) i to, jak często **Sprawdzaj co** (domyślnie 5 minut).

**Sprawdź połączenie** sprawdza wszystko i mówi, co zawiera seedbox. W SFTP klucz seedboksa jest zaufany przy pierwszym połączeniu; jeśli później się zmieni, serwer się zatrzymuje, dopóki nie klikniesz **Zaufaj nowemu kluczowi**.

Za pierwszym razem S.O.K pokazuje, co już jest na seedboksie, i niczego nie pobiera przed odpowiedzią: **Pobierz wszystko**, **Wybierz** niektóre pobrania albo **Tylko to, co przyjdzie później**. Resztę można pobrać później.

Plik jest brany, gdy jego rozmiar przestaje się zmieniać między jednym a drugim sprawdzeniem, a album lub sezon przychodzi w całości, gdy są wszystkie jego pliki. Pliki **zostają na seedboksie**, więc można je dalej udostępniać. Transfer przerwany w połowie wznawia się przy następnym sprawdzeniu, a serwer sprawdza wolne miejsce przed każdym plikiem. Strona Analiza śledzi transfery. Przy wyłączonym automatycznym sortowaniu to, co przychodzi, czeka w swoim folderze na następne **Analizuj**.

## Sprawdzanie biblioteki

Przycisk **Biblioteka** w nagłówku sprawdza Twoje foldery docelowe tak jak aplikacja: brakujące odcinki, utwory i tomy, duplikaty, nazwy do poprawy, puste foldery, podejrzane FLAC (zob. [Sprawdzanie biblioteki](/pl/guide/library)). **Sprawdź teraz** je uruchamia; nic się nie rusza przed **Popraw**, a każda poprawka trafia do Historii. W **Ustawienia → Biblioteka** opcja **Sprawdzaj bibliotekę co tydzień** uruchamia je w nocy, tydzień po ostatnim sprawdzeniu, gdy nic innego nie działa (domyślnie włączona), a **Dni, przez które plik zostaje w koszu** przyjmuje wartości od 1 do 365 (domyślnie 30).

Strona ma dwie części. **Do przejrzenia** zawiera punkty sprawdzania. **Wszystko** pokazuje całą bibliotekę w postaci plakatów: filmy, seriale, albumy i książki, z ich jakością, odcinkami i tym, czego brakuje.

Przy filmie lub serialu **Zmień nazwy ręcznie** otwiera nazwy jego plików, dla tych, których nie zna żadna usługa (turniej, przedstawienie, filmy domowe). Można je zmieniać pojedynczo, zamienić tekst albo ponumerować wszystkie naraz. Nic się nie rusza przed kliknięciem **Zmień nazwy**, zajęta nazwa jest odrzucana, a napisy podążają za swoim filmem. Sprawdzanie zostawia potem te nazwy bez zmian.

## Powiadomienia

S.O.K Server informuje Ciebie i Twoje inne aplikacje o tym, co się dzieje. Ustawia się to w **Ustawienia → Powiadomienia**: kliknąć wiersz, wypełnić go, **Zapisz**, a potem **Testuj**:

| Cel | Co podać | Co robi |
| --- | --- | --- |
| **Discord** | Adres webhooka kanału (ustawienia kanału → Integracje → Webhooki) | Wiadomość na kanale |
| **ntfy** | Serwer (`ntfy.sh` lub własny), trudny do odgadnięcia temat i w razie potrzeby token | Powiadomienie na telefonie |
| **Gotify** | Jego adres i token aplikacji (Apps → Create application) | Powiadomienie z Twojego serwera Gotify |
| **Telegram** | Token bota utworzonego przez @BotFather; napisać do niego raz, a potem **Znajdź mój czat** | Wiadomość od Twojego bota |
| **E-mail** | Serwer SMTP, jego port i zabezpieczenie, użytkownik i hasło, od kogo i do kogo | E-mail |
| **Apprise** | Jeden adres Apprise | Ponad sto innych usług (Pushover, Slack, Matrix, Signal…) |
| **Jellyfin** | Jego adres (`http://jellyfin:8096`) i klucz API (Panel → Klucze API) | Odświeża biblioteki po każdym sortowaniu |
| **Plex** | Jego adres (`http://plex:32400`) i token Plex | Odświeża biblioteki po każdym sortowaniu |
| **Webhook** | Dowolny adres | Wysyła zdarzenie jako JSON (Home Assistant, n8n…) |

Adresy, klucze, tokeny i hasła są zapisywane w postaci zaszyfrowanej i po zapisaniu nie są już nigdy wyświetlane.

Każdy cel wybiera, o czym ma być informowany: **Posortowane pliki**, **Automatyczne sortowanie wstrzymane** (brak miejsca, zmiana nazwy odrzucona), **Seedbox** (problem i powrót do normy), **Sprawdzanie zakończone**, **Lepsza wersja** (zastąpiona albo czeka na Twój wybór) i **Dysk prawie pełny**. Potem sposób wysyłania:

- **Szczegóły**: **Krótko** (jeden wiersz) albo **Szczegółowo** (plakaty, pola i lista plików);
- **Wysyłka**: **Za każdym razem**, **Co godzinę** lub **Podsumowanie dnia** o wybranej godzinie;
- **Godziny ciszy**: problemy zawsze są wysyłane od razu, reszta czeka do końca godzin ciszy albo do podsumowania;
- **Media**: tylko niektóre typy; a dla Discorda **Wspomnij** przy problemach.

Podgląd po prawej pokazuje wiadomość tak, jak pokaże ją cel. Należy uzupełnić **Adres S.O.K Server**, taki jak otwiera się z zewnątrz, aby wiadomości do niego prowadziły. **Dysk prawie pełny** jest zgłaszany raz, gdy dysk z Twoich folderów spadnie poniżej ustawionego progu (domyślnie 50 GB; 0 wyłącza).

**Skrypt** również może uruchamiać się po każdym porządkowaniu, z porządkowaniem jako JSON na wejściu i `SOK_MEDIA_TYPE`, `SOK_RENAMED` i `SOK_AUTO` w środowisku. Ze względów bezpieczeństwa nie ustawia się go na stronie: skrypt należy umieścić w zamontowanym folderze i podać jego ścieżkę w sekcji `environment` kontenera, na przykład `SOK_AFTER_RENAME=/config/after-rename.sh`.

## Ustawienia

Ustawienia mieszczą się na jednej stronie z blokami, a każda zmiana jest zapisywana od razu. Po prawej podgląd na żywo pokazuje plik przed i po, z edytowanym modelem nazwy.

- **Foldery**: **źródła** (obserwowane) i **miejsca docelowe** każdego typu; pierwsze miejsce danego typu jest domyślne. **Komiksy** to folder komiksów i mang z zakładki Książki; gdy jest pusty, trafiają razem z książkami. **Przeglądaj…** pozwala wybrać folder serwera.
- **Zachowanie**: **tryb plików** (**Twarde dowiązanie**, domyślnie, **Kopiuj** lub **Przenieś**), potem te same przełączniki co w aplikacji (zob. [Ustawienia](/pl/guide/settings#zachowanie)), [trzy przełączniki plików wideo](#same-pliki-wideo), **Niepewny język** oraz **Zostaw wolne na każdym dysku** (domyślnie 1 GB): przed porządkowaniem serwer sprawdza, czy dyski, na które trafiają kopie, zachowają to miejsce; jeśli nie, nic się nie rusza, a serwer podaje, ile brakuje. W trybie twardych dowiązań sprawdza, czy dowiązania działają między folderami, a jeśli nie, mówi, co zmienić, z przyciskiem przejścia na **Kopiuj**.
- **Muzyka** i **Książki**: te same przełączniki co w aplikacji: **Zastępuj lepszą wersją**, **Wykrywaj podejrzane FLAC**, tagi utworów i seria książek (zob. [Ustawienia → Muzyka](/pl/guide/settings#muzyka)).
- **Napisy**, **Seedbox**, **Automatyczne sortowanie**, **Biblioteka** i **Powiadomienia**: zob. wyżej.
- **Nazwy plików**: modele nazw, te same co w aplikacji (zob. [Ustawienia → Nazwy plików](/pl/guide/settings#nazwy-plików)).
- **Źródła**: usługi szukane najpierw dla każdego typu i ich klucze. W odróżnieniu od aplikacji obraz **nie ma wbudowanego klucza**: TMDB (filmy i seriale) wymaga własnego klucza, bezpłatnego na [themoviedb.org](https://www.themoviedb.org/settings/api). Deezer, MusicBrainz i Open Library działają bez klucza. Należy kliknąć usługę, wkleić klucz, **Zapisz**, a potem **Testuj**. Klucze są zapisywane w postaci zaszyfrowanej i nie są już nigdy wyświetlane. Klucze podane w zmiennych środowiskowych, na przykład `API_KEY_TMDB_V4`, są oznaczone jako *Ustawiony przez zmienną środowiskową* i nie można ich zmienić w interfejsie.
- **Wygląd**: **motyw**, **Ciemny** (domyślny), **Jasny** lub **Systemowy**, zapamiętywany w każdej przeglądarce, oraz **język** interfejsu i nazw folderów.
- **Konto** i **O aplikacji**: kto jest zalogowany, wersja, folder danych i dokumentacja.

## Historia i cofanie

**Historia** wymienia porządki według dni, z godziną, typem, plikami, skąd i dokąd. Kliknięcie jednego pokazuje jego pliki z tym, czym był każdy: **Cofnij to** przywraca wszystkie pliki porządkowania, po potwierdzeniu; **Przywróć** przywraca jeden plik (z jego napisami). Po częściowym cofnięciu **Cofnij resztę** je kończy.

- **Twarde dowiązanie** lub **kopia** są usuwane: oryginał nigdy się nie ruszył. Kopia przekonwertowana do MKV albo taka, w której zapisano języki lub informacje, również jest usuwana, o ile jej oryginał nadal istnieje.
- **Przeniesiony** plik wraca do starego folderu.
- **Ręczną zmianę nazw** cofa **Przywróć stare nazwy**, a dodane napisy **Usuń te napisy**.

Cofnięcie nigdy nie zastępuje pliku, jak w aplikacji (zob. [Historia i cofanie](/pl/guide/history#co-robi-cofnięcie)).

### Pliki już przetworzone

Przy twardych dowiązaniach plik ze zmienioną nazwą zostaje w pobranych plikach. S.O.K go zapamiętuje i pomija w kolejnych analizach, dopóki się nie zmieni: strona Analiza podaje, ile plików pominięto, z przyciskiem **Pokaż je**. Lista **Już przetworzone** w Historii je pokazuje; należy wybrać te do ponownego przetworzenia (znacznik miniatury, kliknięcie z <kbd>Cmd</kbd>/<kbd>Ctrl</kbd> lub długie przytrzymanie) i kliknąć **Analizuj ponownie**: następna analiza weźmie je tak, jakby właśnie się pojawiły. Plik, którego porządkowanie cofnięto, także jest analizowany ponownie.

## Aktualizacja

```sh
docker compose pull
docker compose up -d
```

Ustawienia, historia i wybory zostają w `/config`.

## Za odwrotnym proxy

S.O.K Server działa za Nginx, Traefik lub Caddy. Jeśli proxy już wymaga logowania (Authelia, Authentik…), logowanie S.O.K można wyłączyć przez `SOK_AUTH=none`: baner przypomina wtedy, że serwer chroni proxy.
