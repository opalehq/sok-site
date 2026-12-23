---
title: Revisión de la biblioteca
description: Encuentre lo que le falta a su biblioteca, sus duplicados y los nombres por corregir, y corríjalos de una vez.
order: 6.5
---

La **Biblioteca** mira sus carpetas de destino, la biblioteca que S.O.K construyó, y enumera lo que merece una mirada: episodios que faltan, duplicados, nombres que no siguen su formato. Lee los nombres y los tamaños de los archivos, y el sonido o la calidad de algunos: no se cambia ningún archivo. Nada se mueve antes de que haga clic en **Corregir**, y cada corrección se puede deshacer.

## Revise su biblioteca

Haga clic en los estantes arriba a la derecha de la ventana y luego en **Revisar ahora**. La revisión lee sus carpetas, luego pregunta a los servicios en línea qué les falta a sus series y álbumes, y después lee el sonido de sus archivos FLAC. Puede ir a otra página mientras tanto, o hacer clic en **Detener**.

S.O.K revisa la biblioteca una vez por sí solo, cuando usted elige su primera carpeta de destino. Después revisa cuando usted lo pide, o al iniciar cuando la última revisión tiene más de una semana, si **Revisar la biblioteca al iniciar** está activado en [Ajustes → Biblioteca](/es/guide/settings#biblioteca).

La página de inicio muestra lo que contiene su biblioteca en **Tu biblioteca**, y cuántos puntos dejó por revisar la última revisión.

## Lo que encuentra

| Punto | Qué significa |
| --- | --- |
| **Episodios que faltan** | Solo los episodios ya emitidos, en las temporadas que usted tiene, sin los especiales. |
| **Pistas que faltan** | De un álbum conocido con seguridad. Con ediciones que difieren, S.O.K no dice nada. |
| **Tomos que faltan** | De una serie de libros o cómics, solo entre su primer y su último tomo: S.O.K no sabe dónde termina una serie. |
| **Duplicados** | La misma película, episodio, pista o libro dos veces. S.O.K conserva la mejor calidad (resolución, códec y HDR, fuente; un FLAC antes que un MP3), o le deja elegir. Dos ediciones o dos partes de una película no son duplicados. |
| **Nombres por corregir** | Un archivo cuyo nombre no sigue su [formato](/es/guide/settings#nombres-de-archivo), con el nombre nuevo que darle. Un episodio sin número recibe el nombre encontrado en TMDB, cuando no hay ninguna duda. |
| **Carpetas de temporada erróneas** | Un episodio en la carpeta de otra temporada. |
| **Carpetas vacías** | Una carpeta que se quedó vacía, o solo con archivos accesorios y sin medios. |
| **FLAC sospechosos** | Pistas probablemente hechas a partir de un archivo comprimido (MP3, AAC…). Solo informativo: nada se mueve. |
| **Por identificar** | Una serie o un álbum del que S.O.K no está seguro. Elíjalo una vez: S.O.K lo recuerda y lo compara al instante. ¿No está en la lista? Búsquelo a mano: el artista y el álbum, o el título de la serie. |

S.O.K no descarga nada: un episodio o una pista que falta es un recordatorio. Cuando una carpeta de destino no está (un disco desconectado), la revisión lo dice y deja fuera sus medios, en lugar de encontrarlos todos como faltantes.

## Corregir

Los puntos se ordenan según lo que necesitan: **Listos** (S.O.K sabe qué hacer), **Por elegir**, **Por identificar**, **Para info** y **Dejados**. Haga clic en un punto para verlo en la escena y luego:

- **Corregir** guarda de una vez todos los puntos listos;
- **Dejar así** deja un punto fuera de las próximas revisiones; **Volver a mostrar** lo recupera.

Cada corrección va al [Historial](/es/guide/history) y se puede deshacer desde allí. Un duplicado, un archivo reemplazado o una carpeta de archivos accesorios nunca desaparece de golpe: va a la **papelera de S.O.K**, una carpeta oculta `.sok-trash` en el mismo disco, que se vacía a los 30 días por defecto (7, 30 o 90 días en [Ajustes → Biblioteca](/es/guide/settings#biblioteca)). Hasta entonces, deshacer la corrección lo devuelve.

## En S.O.K Server

El servidor tiene la misma revisión, desde la tecla **Biblioteca** de su encabezado. En [Ajustes → Biblioteca](/es/guide/server#ajustes), **Revisar la biblioteca cada semana** la lanza de noche, una semana después de la última revisión, cuando nada más se ejecuta; está activada por defecto y solo informa. Vea [S.O.K Server](/es/guide/server#revisión-de-la-biblioteca). El servidor también muestra toda su biblioteca en pósteres, renombra archivos a mano y añade subtítulos.
