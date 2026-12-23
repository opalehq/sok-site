---
title: Ajustes
description: Destinos, nombres de archivo, fuentes y claves API, tema, idioma, comportamiento y formatos de entrada.
order: 5
---

Haga clic en el engranaje arriba a la derecha de la ventana. Los ajustes caben en una sola página de secciones: **Destinos**, **Nombres de archivo**, **Fuentes**, **Apariencia**, **Comportamiento**, **Herramientas**, **Biblioteca**, **Música**, **Libros**, **Formatos de entrada** y **Acerca de**. Cada cambio se guarda al momento: no hay botón *Guardar*.

A la derecha, la **vista previa en directo** muestra un archivo de ejemplo antes y después, con el modelo de nombre que está editando.

## Destinos

La carpeta de cada una de sus bibliotecas: **Películas**, **Series**, **Música**, **Libros**, **Cómics** y **Juegos**. Haga clic en **Cambiar** para elegir una.

Cada página empieza con su destino; aun así puede elegir otro en la página con **Cambiar de carpeta**. Las series van con las películas mientras no tengan carpeta propia, y los cómics y el manga van con los libros mientras **Cómics** esté vacío.

## Nombres de archivo

Define cómo se renombran los archivos. Haga clic en una línea para editar su modelo: las palabras entre llaves se sustituyen por la información del medio, y las variables del tipo aparecen bajo el campo. La vista previa de la derecha sigue lo que escribe. Un modelo se guarda cuando el campo pierde el foco, y solo si se puede usar (llaves cerradas, solo las variables de su tipo).

| Medio | Formato por defecto | Variables disponibles |
| --- | --- | --- |
| **Películas** | `{title} ({year})` | `{title}`, `{year}`, `{quality}` |
| **Series** | `{title} S{season}E{episode} {episode_title}` | `{title}`, `{season}`, `{episode}`, `{episode_title}`, `{season_num}`, `{episode_num}` |
| **Música** | `{artist} - {album}/{track} - {title}` | `{artist}`, `{album}`, `{track}`, `{title}`, `{year}` |
| **Libros** | `{author}/{series}/{series_number} - {title}` | `{author}`, `{title}`, `{year}`, `{series}`, `{series_number}` |
| **Cómics** | `{series}/{series} - T{volume} - {title}` | `{series}`, `{volume}`, `{title}`, `{author}`, `{year}` |
| **Juegos** | `{title} {tags}` | `{title}`, `{year}`, `{platform}`, `{tags}` |

**Ejemplos:**

- `{title} - S{season}E{episode} - {episode_title}` da `Breaking Bad - S01E01 - Piloto.mkv`
- `{title} ({year}) [{quality}]` da `Inception (2010) [1080p].mkv`
- `{artist}/{year} - {album}/{track}. {title}` da `Daft Punk/2001 - Discovery/01. One More Time.mp3`

En los formatos de música, libros y cómics, cada `/` crea una carpeta. Un valor que un archivo no tiene se quita con lo que lo rodea: sin año, `{title} ({year})` da `Título`. `{season_num}` y `{episode_num}` no se completan con ceros (`1` en lugar de `01`). `{series}` y `{series_number}` vienen del nombre del libro o del propio archivo (vea [Libros → Series](/es/guide/music-books-games#series)). **Organización** elige entre **Por serie**, el formato de arriba (el de una instalación nueva), y **Por autor**, `{author} - {title} ({year})` en una carpeta propia. `{tags}` son las etiquetas del nombre original del juego, como `(USA) (Rev 1)`.

Los caracteres que Windows prohíbe en los nombres de archivo (`< > : " / \ | ? *`) se eliminan.

## Fuentes

Las bases de datos en línea donde busca S.O.K, por tipo de medio (películas y series, música, libros, cómics y manga, juegos, pósters y portadas).

Para un tipo con varios servicios, la primera línea, **Se busca primero**, los enumera: haga clic en uno para buscarlo primero. Después, cada servicio tiene una línea con su estado:

| Estado | Servicios | Qué debe hacer |
| --- | --- | --- |
| **Clave integrada** | TMDB, TVDB, Fanart.tv | Nada. Se incluye una clave; aun así puede introducir la suya. |
| **Gratis** | Deezer, MusicBrainz, Google Books, Open Library, AniList | Nada. |
| **Por configurar** | OMDb, Last.fm, Comic Vine, RAWG | Añada una clave personal gratuita (vea más abajo). El estado pasa entonces a **Tu clave**. |
| **No conectado** | Spotify, IGDB | Conecte una cuenta (vea más abajo). El estado pasa entonces a **Conectado**. |

El estado aparece en el color de aviso cuando el servicio que se busca primero aún necesita su clave.

### Añadir una clave personal

1. Haga clic en la línea del servicio y luego en **Obtener**: S.O.K abre la página donde crear una clave gratuita.
2. Copie la clave y péguela en el campo. Se guarda al pulsar <kbd>Intro</kbd> o al salir del campo; vacíe el campo para borrarla.

### Conectar una cuenta

1. Haga clic en la línea de Spotify o de IGDB y luego en **Conectar**.
2. S.O.K pide la clave de API (y el secreto, si el servicio lo necesita) y puede abrir la página del servicio para crearla.
3. Cuando funciona, el estado pasa a *Conectado*. **Desconectar** elimina la conexión.

> Sus claves se guardan cifradas en su ordenador.

## Apariencia

- **Tema**: **Oscuro**, **Claro** o **Sistema** (por defecto), que sigue el modo claro u oscuro de su ordenador.
- **Idioma**: English, Français, Deutsch, Español, Italiano, Português, Русский, Polski. El idioma también fija las palabras de los nombres de carpeta (*Temporada*, *Season*, *Saison*...).

## Comportamiento

| Opción | Efecto |
| --- | --- |
| **Modo de archivo** | **Mover** (por defecto): los archivos salen de la carpeta de origen. **Enlace duro**: el original se queda donde está, para que los torrents sigan compartiéndose, sin ocupar más espacio; el destino debe estar en el mismo disco. **Copiar**: el original se queda, y la copia ocupa el doble. |
| **Crear carpetas faltantes** | Crea las carpetas de serie y de temporada en el destino cuando no existen. |
| **Descargar pósters** | Tras un orden, guarda el póster o la portada de cada elemento donde Plex, Jellyfin y Kodi lo buscan: `Película (Año)-poster.jpg` junto a una película, `poster.jpg` en una carpeta de serie, `cover.jpg` en una carpeta de álbum o de libro. Una imagen que ya existe se conserva. Los juegos no reciben ninguna. Desactivado por defecto. |
| **Copia de seguridad antes de renombrar** | Si ya existe un archivo con el mismo nombre en el destino, guarda una copia con la extensión `.backup` antes de sustituirlo. |
| **Omitir duplicados** | Si ya existe un archivo con el mismo nombre en el destino, deja el archivo de origen donde está en lugar de sustituirlo. |
| **Mover los subtítulos con los vídeos** | Los subtítulos de un vídeo se renombran y se mueven con él. Activado por defecto. Vea más abajo. |
| **Registrar operaciones** | Escribe cada movimiento en el archivo de registro. |

### Subtítulos

Con **Mover los subtítulos con los vídeos** activado, un archivo de subtítulos (`.srt`, `.ass`, `.ssa`, `.sub`, `.idx`, `.vtt`) con el nombre de su vídeo lo sigue, con el idioma que indica: `Película.es.srt` pasa a `Dune (2021).es.srt`, `Película.en.forced.srt` pasa a `Dune (2021).en.forced.srt`.

Cuando el nombre no indica idioma, S.O.K lee el texto de los subtítulos y añade su idioma, solo cuando está seguro: `Película.srt` escrito en español pasa a `Dune (2021).es.srt`.

Los subtítulos de una carpeta **`Subs`** (o `Subtitles`) junto al vídeo también lo siguen: los de `Subs/<nombre del episodio>/` para un episodio, los que están directamente en `Subs/` para una película sola en su carpeta. Se nombran según su idioma, `2_English.srt` pasa a `Dune (2021).en.srt`, y se numeran cuando dos tienen el mismo (`Dune (2021).en.2.srt`).

## Herramientas

**MKVToolNix** lee la resolución y el códec de un vídeo cuyo nombre no dice nada, para comparar dos versiones de una película o de un episodio (vea [Películas → Ya en su biblioteca](/es/guide/movies#ya-en-su-biblioteca)). S.O.K lo busca por sí solo; si no lo encuentra, haga clic en **Elegir mkvmerge**. Sin él, la calidad solo se lee en el nombre del archivo. Es gratuito en [mkvtoolnix.download](https://mkvtoolnix.download).

## Biblioteca

- **Días en la papelera**: 7, 30 (por defecto) o 90. Cuánto tiempo se queda en la papelera de S.O.K un archivo enviado por una corrección de la [revisión de la biblioteca](/es/guide/library) o por una mejor versión, para poder devolverlo.
- **Revisar la biblioteca al iniciar**: cuando la última revisión tiene más de una semana. Desactivado por defecto: S.O.K solo revisa cuando usted lo pide, desde la [Biblioteca](/es/guide/library).

## Música

- **Reemplazar por una versión mejor**: un álbum en FLAC reemplaza el mismo álbum en MP3, o en FLAC de una calidad real más baja, cuando usted hace clic en **Reemplazar**. Desactivado por defecto: se quedan los dos.
- **Detectar FLAC sospechosos**: lee el sonido de las pistas sin pérdida y señala las que probablemente vienen de un archivo comprimido. Activado por defecto.
- **Escribir la información en las pistas** y **Reemplazar la información que ya está**: vea [Música → Etiquetas y portada](/es/guide/music-books-games#etiquetas-y-portada). Desactivado por defecto, y no con enlaces duros.

## Libros

- **Escribir la serie en los archivos** y **Reemplazar la información que ya está**: vea [Libros → Cómics y manga](/es/guide/music-books-games#cómics-y-manga). Desactivado por defecto, y no con enlaces duros.

## Formatos de entrada

Describe cómo se llaman **sus** archivos, para que S.O.K lea nombres que no conoce. Use las variables de los nombres de archivo:

1. Elija el **Tipo** (Serie de TV, Película, Música, Libro, Juego).
2. Escriba un patrón, por ejemplo `{artist} - {year} - {album} - {track} - {title}`, y haga clic en **Añadir**.
3. Compruébelo: pegue un nombre de archivo, con su extensión, en el campo de debajo. S.O.K muestra lo que lee y qué patrón ha usado.

Sus patrones se prueban antes que las formas que S.O.K ya conoce, listadas bajo el campo (*Reconocidos por defecto*).

- Los espacios, los puntos y los guiones bajos son el mismo separador: `{title} {year}` también lee `The.Matrix.1999`.
- `{ignore}` salta una parte del nombre, como la calidad o el grupo de publicación: `{title} {year} {ignore}` lee `Dune.2021.1080p.BluRay-GROUP`.
- `{year}` toma cuatro cifras, y los números de temporada, episodio, pista y disco toman cifras.
- Un patrón de serie de TV necesita `{episode}`, los demás `{title}`.

Un vídeo leído por un patrón de serie de TV cuenta como episodio en la página de inicio, y uno leído por un patrón de película, como película.

## Acerca de

- **Versión**: la versión que está usando.
- **Buscar actualizaciones**: al arrancar, S.O.K le avisa cuando hay una nueva versión. En Linux, puede sustituir la AppImage por la nueva versión y reiniciarse.
- **Discord Rich Presence**: muestra en su perfil de Discord lo que hace en S.O.K.
- **Restablecer ajustes**: devuelve cada ajuste a su valor por defecto, tras una confirmación.
