---
title: Historial y deshacer
description: Vea los renombrados que ha hecho y devuelva los archivos a donde estaban.
order: 6
---

S.O.K recuerda sus últimos 100 órdenes. Cada uno se puede deshacer, entero o archivo por archivo.

## Justo después de un orden

Al final de un orden, la página tiene la tecla **Deshacer el orden**. Haga clic en ella y los archivos vuelven a su carpeta, con su nombre anterior. También vuelven a la lista: puede elegir otro resultado y ordenarlos de nuevo.

La página de inicio también recuerda su último orden en una banda, con **Deshacer este orden**.

## La página Historial

Haga clic en el reloj arriba a la derecha de la ventana (en un Mac, también **Visualización → Historial** o <kbd>Cmd</kbd>+<kbd>Y</kbd>). Los órdenes se agrupan por día (hoy, ayer, antes en este mes); los meses más antiguos se pliegan en una línea cada uno. Cada línea da la hora, las portadas, lo que se ordenó (*5 archivos ordenados*), de dónde y adónde, y el tamaño.

Haga clic en un orden para verlo en la escena: de dónde vino y adónde fue, la transferencia (movidos, enlaces duros o copiados), el tamaño y sus archivos, cada uno con lo que **era**. Señale una ruta para leerla entera.

- **Deshacer** devuelve todos los archivos del orden, tras una confirmación.
- La tecla junto a un archivo (**Devolver este archivo**) devuelve solo ese archivo. Cuando un orden tiene muchos archivos, haga clic en *y N archivos más* para listarlos todos.
- **Abrir la carpeta** muestra adónde fueron los archivos.
- Una ordenación con un **FLAC sospechoso** lo dice en su línea, y muestra esas pistas primero.
- Un orden deshecho se marca *Deshecho*, o *Deshecho en parte* cuando solo algunos de sus archivos volvieron. Cuando se han movido archivos desde entonces, la línea lo indica.
- **Vaciar el historial**, abajo, olvida todos los órdenes, tras una confirmación. Los archivos se quedan donde están, pero los órdenes ya no se pueden deshacer.

## Lo que hace deshacer

- Cada archivo vuelve a su carpeta anterior, con su nombre anterior. Sus subtítulos vuelven con él.
- Un archivo ordenado con un **enlace duro** o una **copia** se borra, si el original sigue ahí: el original nunca se movió.
- Si un orden sustituyó un archivo y *Copia de seguridad antes de renombrar* estaba activado, el archivo sustituido se devuelve.
- Los pósters y portadas guardados por el orden se borran cuando todos sus archivos han vuelto. Las imágenes que ya estaban nunca se tocan.
- Las carpetas creadas por el orden se borran si se quedan vacías.
- Un archivo que una mejor versión sustituyó, o que una corrección de la [revisión de la biblioteca](/es/guide/library) envió a la papelera de S.O.K, vuelve de la papelera, mientras esta no se haya vaciado.

Deshacer **nunca sustituye un archivo**. Un archivo se deja donde está, y aparece en el mensaje con el motivo, cuando:

- se **movió o borró** después del orden;
- **otro archivo tiene su nombre anterior** en la carpeta anterior.

Mueva o renombre usted ese archivo y vuelva a hacer clic en **Deshacer**: los archivos que ya volvieron se omiten.
