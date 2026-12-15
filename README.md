# Web profesional de Álvaro García Sánchez

Web estática publicada con GitHub Pages.

## Cómo actualizar el contenido

Todo el contenido que cambia con frecuencia está en **`data.js`**:

- `publications`: publicaciones (título, año, tipo, temas, revista, autores, enlace).
- `projects`: proyectos de investigación (`kind: "research"`) y de transferencia (`kind: "transfer"`).
- `software`, `talks`, `students`, `playlists`, `downloads`.

Para añadir un elemento, copia una entrada de la lista, pégala y cambia los datos.
Los textos con `{ es: "...", en: "..." }` se muestran según el idioma elegido.

Tipos de publicación: `journal`, `conference`, `chapter`, `book`.
Temas: `rl`, `energy`, `log`, `fin`, `meta`, `mp`, `teach`.

Los textos fijos (presentación, cabecera, docencia…) están en `index.html` (español)
y en el diccionario `EN` de `app.js` (inglés).

Para subir un PDF a la zona de descargas: añade el archivo al repositorio
y crea una entrada en `downloads` con `url: "nombre.pdf"`.
