---
title: Películas
description: Renombre muchos archivos de película de una vez, cada uno con su propia película.
order: 3
---

La página **Películas** renombra todo un lote de películas de una vez: cada archivo se asocia con su propia película.

**Formatos compatibles:** `.mkv`, `.mp4`, `.avi`, `.mov`, `.wmv`, `.flv`, `.webm`, `.m4v`, `.mpg`, `.mpeg`, `.3gp`, `.ogv`, `.ts`, `.m2ts`

## Paso a paso

### 1. Añada sus películas

Suelte sus archivos de vídeo o sus carpetas en la ventana, o haga clic en **Elegir una carpeta**. S.O.K busca vídeos dentro de las carpetas, subcarpetas incluidas. Puede soltar más archivos en cualquier momento: se suman a la lista.

S.O.K busca entonces cada archivo por sí solo, a partir de su nombre.

### 2. Revise la lista

Cada película es una línea: su póster, el título y el año encontrados, y debajo lo que el archivo **era**, su nombre original. A la derecha, la calidad leída en el nombre (`4K`, `1080p`…) y un indicador de cinco muescas: lo seguro que está S.O.K del resultado.

Haga clic en una línea, o muévase con las teclas <kbd>↑</kbd> y <kbd>↓</kbd>, para verla en la escena: su póster, su formato, su tamaño, la base que la ha reconocido y la ruta completa donde **se guardará**.

La frase bajo el título resume la lista, por ejemplo *6 reconocidos. 1 espera tu respuesta.* Una película está reconocida cuando un resultado tiene el título del archivo y, si el archivo indica uno, su año. Las demás esperan su respuesta:

- **Varios resultados posibles**, o **no se encontró nada** (el título muestra *Título desconocido*): la escena pregunta **¿Qué película es?** Escriba el título en el campo de búsqueda (añada el año para distinguir los remakes: `Dune 2021`) y haga clic en el resultado correcto. **Cancelar** vuelve a la escena.
- **El resultado es incorrecto**: haga clic en **No es esto** en la escena, luego busque y elija el correcto.
- **El archivo no es una película**, o quiere dejarlo fuera: haga clic en **Dejar este archivo**. Sale de la lista y se queda donde está.

### 3. Elija el destino

El destino de las películas es el de [Ajustes → Destinos](/es/guide/settings#destinos). Para cambiarlo, haga clic en **Cambiar de carpeta** abajo. La línea bajo las teclas indica adónde van las películas y cuántos archivos no reconocidos se quedan donde están.

### 4. Ordene

Haga clic en **Ordenar las películas**: su número es el de películas reconocidas. El atajo es <kbd>Cmd</kbd>+<kbd>R</kbd> en un Mac, <kbd>Ctrl</kbd>+<kbd>R</kbd> en Windows y Linux.

Solo se renombran las películas reconocidas; las demás se quedan en la lista. No hay confirmación: la lista muestra cada archivo mientras se mueve, y **Detener** se detiene tras el archivo en curso (lo ya ordenado sigue ordenado). Mientras tanto puede ir a otra página.

Al final, la página dice *5 películas ordenadas.*, con cada nueva ruta, el tiempo empleado y lo que se quedó en su sitio. **Abrir la carpeta** muestra el destino; **Deshacer el orden** devuelve cada archivo exactamente a donde estaba. Un archivo que aún espera tiene una tecla **Elegir**: elija su película y vuelva a ordenar.

## Resultado

Con el formato por defecto, cada archivo se renombra como `Título (Año)` en la carpeta de destino:

```text
Películas/
├── Dune (2021).mkv
├── Origen (2010).mp4
└── Matrix (1999).mkv
```
Puede cambiar el formato en [Ajustes → Nombres de archivo](/es/guide/settings#nombres-de-archivo), por ejemplo para añadir la calidad con `{quality}`. Los subtítulos siguen a su película (vea [Ajustes → Comportamiento](/es/guide/settings#comportamiento)).

Una edición especial conserva su nombre, `Heat (1995) - Director's Cut.mkv`, y una película en varios archivos conserva sus partes: `Dune (2021) - cd1.avi` y `Dune (2021) - cd2.avi`.

## Ya en su biblioteca

Antes de ordenar, S.O.K mira si su biblioteca ya tiene la película: el mismo archivo, o la misma película en su carpeta. Compara entonces solo lo que lee con seguridad: la **resolución**, luego el **códec** y el HDR, luego la **fuente** (WEB, Blu-ray, Remux). El tamaño nunca decide por sí solo. La calidad del archivo antiguo viene de su nombre, de su nombre original en el Historial, o del propio archivo cuando [MKVToolNix](/es/guide/settings#herramientas) está presente.

- **Mejor versión**: el archivo nuevo es mejor. La línea dice *por reemplazar*; haga clic en **Reemplazar** en la escena. Al ordenar, el archivo antiguo va a la papelera de S.O.K, en el mismo disco, y sus subtítulos en un idioma que el nuevo no tiene se conservan.
- **Ya en tu biblioteca**: su copia es igual o mejor. El archivo nuevo se queda donde está; **Reemplazar igualmente** lo ordena de todos modos.
- **Calidad desconocida**: S.O.K no puede leer la calidad del archivo antiguo, así que se lo pregunta: **Reemplazar** o **Quedarme con la antigua**.

La escena muestra los dos archivos lado a lado, criterio por criterio, y dónde se leyó cada calidad. La papelera se vacía a los 30 días por defecto (vea [Ajustes → Biblioteca](/es/guide/settings#biblioteca)); hasta entonces, deshacer el orden desde el [Historial](/es/guide/history) devuelve el archivo antiguo.
