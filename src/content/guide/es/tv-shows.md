---
title: Series
description: Renombre sus episodios y ordénelos en carpetas de serie y de temporada.
order: 2
---

La página **Series** toma episodios, de una serie o de varias, y los convierte en una biblioteca ordenada por serie y temporada.

## Antes de empezar

S.O.K encuentra el número de temporada y de episodio en cada nombre de archivo. Las formas más habituales son:

| Forma | Ejemplo |
| --- | --- |
| `S01E02` | `breaking.bad.s01e02.720p.mkv` |
| `1x02` | `Breaking Bad 1x02.mkv` |
| `Season 1 Episode 2` | `Breaking Bad Season 1 Episode 2.mkv` |

Un archivo cuyo nombre S.O.K no sabe leer puede describirse en [Ajustes → Formatos de entrada](/es/guide/settings#formatos-de-entrada).

Para un episodio sin número que ya está en su biblioteca, como `Temporada 2/05 - El título.mkv`, la [revisión de la biblioteca](/es/guide/library) lo busca en TMDB y propone su nombre.

**Formatos compatibles:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Paso a paso

### 1. Añada sus episodios

Suelte una o varias carpetas en la ventana, o haga clic en **Elegir una carpeta**. S.O.K también mira en las subcarpetas. Agrupa los episodios por serie, así que una carpeta de descargas con varias series no es problema: la frase bajo el título dice entonces *Repartidos en 2 series.*

### 2. Revise cada serie

Cada serie es una línea: su póster, su título, sus temporadas y su número de episodios (*Temporada 1 · 3 episodios*). Bajo la serie elegida aparecen sus episodios con su nuevo nombre (*S01E01 Piloto*) y lo que era cada archivo.

La escena muestra el póster de la serie y, para cada temporada, un cuadrado por episodio: los que usted tiene están encendidos, por ejemplo *3 episodios encontrados de 7*.

Si S.O.K no está seguro de la serie, o no encontró nada, la escena pregunta **¿Qué serie es?** Escriba el título y haga clic en el resultado correcto (el año ayuda a distinguir los remakes). **No es esto** vuelve a buscar una serie incorrecta, y **Dejar este archivo** la quita de la lista: sus archivos se quedan donde están.

### 3. Elija el destino

El destino de las series es el de [Ajustes → Destinos](/es/guide/settings#destinos), normalmente la raíz de su biblioteca de series (por ejemplo `D:\Medios\Series`). Para cambiarlo, haga clic en **Cambiar de carpeta** abajo.

### 4. Ordene

Haga clic en **Ordenar los episodios** (<kbd>Cmd</kbd>+<kbd>R</kbd> en un Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> en Windows y Linux). No hay confirmación: la lista muestra cada archivo mientras se mueve, y **Detener** se detiene tras el archivo en curso. Al final, **Deshacer el orden** devuelve cada archivo a donde estaba.

## Resultado

Con los ajustes por defecto, obtiene:

```text
Series/
└── Breaking Bad/
    ├── Temporada 1/
    │   ├── Breaking Bad S01E01 Piloto.mkv
    │   └── Breaking Bad S01E02 El gato está en la bolsa.mkv
    └── Temporada 2/
        └── ...
```
La palabra *Temporada* sigue el idioma de la app (*Season*, *Saison*…). Cuando la serie ya tiene carpetas de temporada en su carpeta, una temporada nueva se nombra como ellas: `Temporada 05` junto a `Temporada 01`.

Puede cambiar el formato de los nombres en [Ajustes → Nombres de archivo](/es/guide/settings#nombres-de-archivo). Cada orden aparece en la página [Historial](/es/guide/history).

## Episodios ya en su biblioteca

Como con las películas, S.O.K compara un episodio que su biblioteca ya tiene con el nuevo y solo lo reemplaza por una versión mejor, cuando usted hace clic en **Reemplazar** (vea [Películas → Ya en su biblioteca](/es/guide/movies#ya-en-su-biblioteca)). Un pack de temporada se juzga episodio por episodio: la línea dice, por ejemplo, *2 nuevos · 1 ya está*, y **Reemplazar** ordena los episodios nuevos y mejores y deja los demás.
