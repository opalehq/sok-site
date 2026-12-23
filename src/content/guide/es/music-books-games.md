---
title: Música, libros y juegos
description: Renombre y ordene álbumes, canciones, libros y juegos en una biblioteca limpia.
order: 4
---

Estas páginas funcionan como la página [Películas](/es/guide/movies): suelte sus archivos, revise la lista, elija el destino con **Cambiar de carpeta** y haga clic en la tecla de abajo (**Ordenar las canciones**, **Ordenar los libros**, **Ordenar los juegos**). Los elementos de los que S.O.K no está seguro esperan su respuesta en la escena; **No es esto** y **Dejar este archivo** funcionan igual.

> **Importante:** por defecto, los archivos se **mueven**, no se copian (vea el modo de archivo en [Ajustes → Comportamiento](/es/guide/settings#comportamiento)). Puede deshacer un orden al final de la página o desde la página [Historial](/es/guide/history).

## Música

**Formatos compatibles:** `.mp3`, `.flac`, `.wav`, `.m4a`, `.aac`, `.ogg`, `.opus`, `.wma`, `.ape`, `.alac`, `.aiff`, `.dsd`, `.dsf`

La página **Música** muestra portadas. Suelte álbumes y canciones sueltas juntos: las pistas de una carpeta de álbum forman un álbum, que se busca como álbum, y una canción sola se busca como canción. La frase bajo el título indica cuántos álbumes se encontraron (*En 2 álbumes.*).

Haga clic en una portada para ver el álbum en la escena, con sus pistas y su duración. Cuando S.O.K no está seguro, la escena pregunta **¿Qué es?**: busque el álbum o el título, con el artista si quiere, y haga clic en el resultado correcto.

S.O.K toma el artista, el álbum y el año del álbum encontrado en línea, y el título y el número de cada pista de sus etiquetas (o de su nombre, como `01 - Título.mp3` o `Artista - Álbum - 01 - Título.mp3`). Una canción suelta está reconocida cuando un resultado tiene su título y, si el archivo los indica, su artista y su álbum. Una canción encontrada solo en recopilatorios siempre espera su respuesta: elija usted la edición correcta.

Las pistas siguen el [formato de música](/es/guide/settings#nombres-de-archivo), `{artist} - {album}/{track} - {title}` por defecto. La `/` crea una carpeta:

```text
Música/
└── Daft Punk - Discovery/
    ├── 01 - One More Time.mp3
    └── 02 - Aerodynamic.mp3
```
### Etiquetas y portada

Con **Escribir la información en las pistas** activado (en [Ajustes → Música](/es/guide/settings#música)), S.O.K escribe el artista, el artista del álbum, el álbum, el título, los números de pista y de disco, el año, el género, la portada y los identificadores MusicBrainz del álbum encontrado en cada pista MP3, FLAC, M4A, OGG y Opus. Por defecto rellena solo los campos vacíos; **Reemplazar la información que ya está** los reescribe todos. Un campo que el servicio no tiene nunca se borra, y una portada que la pista ya tiene siempre se conserva. Está desactivado por defecto, y no es posible con enlaces duros: la pista es la del torrent, no debe cambiar.

### Un álbum que ya tiene

Cuando su biblioteca ya tiene un álbum, S.O.K lo compara pista por pista. Con **Reemplazar por una versión mejor** activado, un álbum en FLAC reemplaza las mismas pistas en MP3, o en FLAC de una resolución real más baja (lo que contiene el sonido, no lo que dice el archivo), cuando usted hace clic en **Reemplazar**; las pistas antiguas van a la papelera de S.O.K. Desactivado (por defecto), se quedan las dos.

### FLAC sospechosos

Con **Detectar FLAC sospechosos** activado (por defecto), S.O.K lee el sonido de cada archivo FLAC, WAV y AIFF, cerca de un segundo por pista, y señala los que probablemente vienen de un archivo comprimido (MP3, AAC…): sus agudos están cortados, o conservan las huellas de un codificador. Una pista así se marca *FLAC sospechoso*: se ordena igualmente, pero nunca reemplaza nada por sí sola. La [revisión de la biblioteca](/es/guide/library) también señala los FLAC sospechosos que ya están en su biblioteca.

**Bases de datos:** Deezer y MusicBrainz (gratuitas), Spotify (con una conexión) y Last.fm (con una clave personal).

## Libros

**Formatos compatibles:** `.epub`, `.mobi`, `.azw`, `.azw3`, `.pdf`, `.djvu`, `.fb2`, `.cbz`, `.cbr`, `.cb7`, `.lit`, `.pdb`, `.txt`, `.rtf`, `.doc`, `.docx`

La página **Libros** toma libros, cómics y manga juntos. S.O.K lee el autor y el título en nombres de archivo como:

- `Autor - Título.epub`
- `Autor - Título (2023).epub`
- `Autor - [Serie 01] - Título.epub`

Un libro está reconocido cuando un resultado tiene su título y su autor. El año no se compara: a menudo es el de la primera edición.

### Series

S.O.K lee la serie de un libro y su número en el nombre del archivo, luego en el propio archivo (la serie de un EPUB, el `ComicInfo.xml` de un cómic), luego en una carpeta de la serie donde ya está numerado. Nunca adivina: sin serie, el libro se guarda solo.

En **Ajustes → Nombres de archivo**, **Organización** elige la disposición: **Por serie** (la de una instalación nueva) o **Por autor**:

```text
Libros/
└── Frank Herbert/
    ├── Dune/
    │   ├── 01 - Dune.epub
    │   └── 02 - Dune Messiah.epub
    └── The Santaroga Barrier.epub
```
**Por autor** conserva una carpeta por libro, `Frank Herbert/Frank Herbert - Dune (1965)/`.

### Cómics y manga

Los archivos CBZ, CBR y CB7 son cómics; un PDF es un libro, salvo que indique en la escena **Es un cómic**. Un cómic se guarda por serie y tomo, con el [formato de cómics](/es/guide/settings#nombres-de-archivo):

```text
Cómics/
└── One Piece/
    ├── One Piece - T01 - Romance Dawn.cbz
    └── One Piece - T02 - Buggy the Clown.cbz
```
Los cómics van con los libros, o a una carpeta propia: **Cómics** en [Ajustes → Destinos](/es/guide/settings#destinos). Kavita y Jellyfin los leen mejor así. Un cómic que ningún servicio conoce puede ordenarse igualmente a partir de su propio archivo, cuando usted revisa su título.

Con **Escribir la serie en los archivos** activado (en [Ajustes → Libros](/es/guide/settings#libros)), S.O.K escribe la serie y su número en los cómics CBZ y en los libros EPUB, para apps de lectura como Komga y Kavita. No con enlaces duros.

**Bases de datos:** Google Books y Open Library (gratuitas) para los libros; AniList (gratuita) para el manga y Comic Vine (con una clave gratuita) para los cómics. Sin clave de Comic Vine, los cómics se ordenan con su `ComicInfo.xml` y el nombre del archivo.

## Juegos

**Formatos compatibles:** imágenes de disco (`.iso`, `.bin`, `.cue`, `.img`, `.mdf`, `.nrg`, `.rvz`, `.wbfs`, `.cdi`...) y ROM de cartuchos (`.nes`, `.sfc`, `.smc`, `.n64`, `.z64`, `.gb`, `.gbc`, `.gba`, `.nds`, `.3ds`, `.gen`, `.sms`, `.gg`...).

Los archivos de un mismo juego, como un `.cue` y sus `.bin` o varios discos, forman una sola línea. La búsqueda deja fuera las etiquetas del nombre (`(USA)`, `(Rev 1)`, `[SLUS-12345]`).

Los juegos se ordenan por plataforma, encontrada gracias a una etiqueta `[SNES]` en el nombre, a la extensión o a un nombre de carpeta como `PS1`. Un juego de un solo archivo conserva las etiquetas de su nombre, en las que se basan las colecciones de ROM, y sigue el [formato de juegos](/es/guide/settings#nombres-de-archivo). Un juego de varios archivos tiene su propia carpeta y conserva sus nombres de archivo, ya que un `.cue` cita sus `.bin` por su nombre:

```text
Juegos/
├── Super Nintendo/
│   └── Super Mario World (USA) (Rev 1).sfc
└── PlayStation/
    └── Final Fantasy VII (1997)/
        ├── Final Fantasy VII (USA) (Disc 1).cue
        └── Final Fantasy VII (USA) (Disc 1).bin
```
**Bases de datos:** RAWG (con una clave gratuita) e IGDB (con una conexión). Vea [Ajustes → Fuentes](/es/guide/settings#fuentes).
