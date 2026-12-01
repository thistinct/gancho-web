# gancho_web

Sitio estático de [Gancho](https://github.com/thistinct/gancho). Sin dependencias ni paso de build: abrí `index.html` en el navegador, o servilo con cualquier hosting estático (GitHub Pages, Netlify, Cloudflare Pages).

- `index.html`: la página (en español).
- `style.css`: estilos, con modo claro y oscuro.
- `download.js`: apunta los botones de descarga a los archivos de la última versión en GitHub Releases y marca el sistema del visitante.
- `img/`: el ícono de la app, tomado de `crates/gancho-desktop/icons/icon.png`.

Para probar localmente: `python3 -m http.server` en esta carpeta y abrir http://localhost:8000.
