---
title: Primeros pasos
description: Instale S.O.K, conozca la interfaz y ordene su primera carpeta.
order: 1
---

S.O.K (Storage Organisation Kit) identifica sus archivos multimedia mediante bases de datos en línea y luego los renombra y los mueve a una biblioteca limpia, compatible con Plex, Jellyfin y Kodi.

## Instalación

S.O.K está disponible para **Windows 10 y 11 (64 bits)**, **macOS en Apple Silicon** (M1 o posterior) y **Linux** (64 bits, Intel/AMD o ARM).

### Windows

1. Vaya a la página [Descargar](/es/download) y descargue el instalador (`SOK_Setup_vX.Y.Z.exe`).
2. Ejecute el instalador. Está en inglés; marque **Create a desktop shortcut** si quiere un acceso directo en el escritorio.
3. Inicie **S.O.K** desde el menú Inicio o desde el escritorio.

> Windows SmartScreen puede mostrar una advertencia la primera vez que ejecute el instalador. Haga clic en **Más información** y luego en **Ejecutar de todas formas**.

### macOS

1. Vaya a la página [Descargar](/es/download) y descargue la imagen de disco (`SOK_macOS_vX.Y.Z.dmg`).
2. Abra la imagen de disco y arrastre **S.O.K** a la carpeta **Aplicaciones**.
3. Inicie **S.O.K** desde la carpeta Aplicaciones o desde el Launchpad.

> La primera vez que abra S.O.K, macOS indica que no puede verificar al desarrollador. Cierre el mensaje, abra **Ajustes del Sistema → Privacidad y seguridad**, desplácese hacia abajo y haga clic en **Abrir igualmente** junto al mensaje sobre S.O.K. Confirme con su contraseña. Solo hay que hacerlo una vez.

### Linux

S.O.K se distribuye como AppImage: un único archivo que funciona en la mayoría de las distribuciones, sin nada que instalar.

1. Vaya a la página [Descargar](/es/download) y descargue la AppImage de su procesador:
   - **Intel/AMD** (`SOK_Linux_vX.Y.Z_x86_64.AppImage`) para la mayoría de los PC.
   - **ARM** (`SOK_Linux_vX.Y.Z_aarch64.AppImage`) para los PC ARM.

   ¿No está seguro? Ejecute `uname -m` en un terminal: muestra `x86_64` o `aarch64`.
2. Permita que el archivo se ejecute: haga clic derecho sobre él en su gestor de archivos, abra **Propiedades** y active **Permitir ejecutar el archivo como un programa** (el texto depende de su escritorio). En un terminal: `chmod +x SOK_Linux_*.AppImage`.
3. Haga doble clic en el archivo para iniciar **S.O.K**. Se añade a su menú de aplicaciones, así la próxima vez podrá iniciarlo desde allí.

> La versión Intel/AMD necesita Ubuntu 22.04, Debian 12, Fedora 35 o una distribución más reciente. La versión ARM necesita Ubuntu 24.04, Debian 13, Fedora 40 o más reciente.

S.O.K funciona sin configuración: las bases de datos principales (TMDB, TVDB) incluyen una clave integrada. Solo necesita una conexión a internet.

## La interfaz

Arriba de la ventana está la navegación:

- el cubo **S.O.K** vuelve a la página de inicio;
- **Películas**, **Series**, **Música**, **Libros** y **Juegos** abren la página de cada tipo. Un pequeño número junto a una página indica cuántos archivos tiene por ordenar;
- a la derecha, los estantes abren la [Biblioteca](/es/guide/library), el reloj el [Historial](/es/guide/history) y el engranaje los [Ajustes](/es/guide/settings).

En un Mac, el menú **Visualización** también abre las páginas: <kbd>Cmd</kbd>+<kbd>1</kbd> para el inicio, de <kbd>Cmd</kbd>+<kbd>2</kbd> a <kbd>Cmd</kbd>+<kbd>6</kbd> para los cinco tipos, <kbd>Cmd</kbd>+<kbd>Y</kbd> para el Historial.

Todas las páginas tienen la misma disposición: a la izquierda lo que hay por ordenar, y a la derecha la **escena**, que muestra el elemento elegido (su póster o su portada, lo que S.O.K ha encontrado y adónde irá).

### La página de inicio

La página de inicio dice **Suelta todo aquí.** Suelte archivos o carpetas en cualquier parte de la ventana, o haga clic en **Elegir una carpeta** (<kbd>Cmd</kbd>+<kbd>O</kbd> en un Mac, <kbd>Ctrl</kbd>+<kbd>O</kbd> en Windows y Linux).

S.O.K ordena los archivos por tipo y envía cada uno a su página, que los busca enseguida. La página de inicio muestra entonces una línea por tipo, con cuántos archivos se han reconocido y cuántos esperan su respuesta; **Ver** abre la página.

De algunos archivos S.O.K solo puede suponer el tipo, como una imagen de disco (¿un juego o un vídeo?) o un vídeo entre episodios (¿un extra?). Aparecen bajo los tipos, con el motivo: elija su tipo y haga clic en **Añadir**.

A la derecha, **Tu biblioteca** cuenta lo que contienen sus carpetas de destino e indica cómo fue su última revisión; **Ver** abre la [Biblioteca](/es/guide/library). **Tus discos** muestra el espacio usado y libre en cada disco de su ordenador. Una banda recuerda su último orden, con **Deshacer este orden**.

### Ordenar todo

Cuando sus archivos están reconocidos, **Ordenar todo** guarda de una vez todo lo que está listo, en todas las páginas. El atajo funciona desde cualquier página: <kbd>Mayús</kbd>+<kbd>Cmd</kbd>+<kbd>R</kbd> en un Mac, <kbd>Ctrl</kbd>+<kbd>Mayús</kbd>+<kbd>R</kbd> en Windows y Linux.

La página de inicio enumera primero lo que se va a ordenar, tipo por tipo: cada uno va a la carpeta de destino de su tipo, y **Tus discos** muestra el espacio que le quedará a cada disco. Nada se mueve antes de **Ordenar**. Solo se ordenan los archivos listos: los que esperan su respuesta se quedan donde están, y un tipo sin carpeta de destino también.

El orden va tipo por tipo, y puede ir a otra página mientras tanto. Al final, cada tipo es un orden propio en el [Historial](/es/guide/history), que se puede deshacer por separado; **Ver lo pendiente** abre lo que aún le necesita.

## Su primera organización

La forma más rápida de ver S.O.K en acción es una serie:

1. Abra **Series**.
2. Suelte la carpeta de sus episodios en la ventana, o haga clic en **Elegir una carpeta**. S.O.K agrupa los episodios por serie y busca cada serie.
3. Haga clic en **Cambiar de carpeta** abajo y elija adónde van sus series. Ahí se creará su biblioteca. También puede fijarla de una vez por todas en [Ajustes → Destinos](/es/guide/settings#destinos).
4. Revise los nuevos nombres en la lista y haga clic en **Ordenar los episodios** (<kbd>Cmd</kbd>+<kbd>R</kbd> en un Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> en Windows y Linux).

No hay confirmación: puede detener el orden con **Detener**, y deshacerlo. Al final, la página indica cuántos archivos se han ordenado, con **Abrir la carpeta** y **Deshacer el orden**: los archivos vuelven exactamente a donde estaban.

> **Importante:** por defecto, los archivos se **mueven**: salen de la carpeta de origen y van al destino. Elija **Enlace duro** o **Copiar** en [Ajustes → Comportamiento](/es/guide/settings#comportamiento) para conservar los originales. Puede deshacer un orden desde la página [Historial](/es/guide/history), siempre que los archivos no se hayan movido desde entonces.

## Siguientes pasos

- [Series](/es/guide/tv-shows): series, temporadas y episodios
- [Películas](/es/guide/movies): renombrar de una vez una carpeta entera de películas
- [Música, libros y juegos](/es/guide/music-books-games)
- [Revisión de la biblioteca](/es/guide/library): episodios que faltan, duplicados, nombres por corregir
- [Historial y deshacer](/es/guide/history): devolver archivos renombrados
- [Ajustes](/es/guide/settings): destinos, nombres de archivo, fuentes, tema e idioma
- [Preguntas frecuentes y solución de problemas](/es/guide/faq)
