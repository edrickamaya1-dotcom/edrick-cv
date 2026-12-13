# edrick-cv

Mi CV en forma de página web. Está en español e inglés, tiene tema claro y oscuro, y la foto se muestra en pixel art.

![Captura del CV](docs/screenshot.jpg)

Sitio: https://edrick-cv.vercel.app

## El avatar en pixel art

La foto no está editada a mano. `script.js` la convierte cada vez que se abre la página:

1. Recorta la cara de `assets/photo.jpg` y la dibuja en un `<canvas>` de 32×32.
2. Reduce los colores a 10 con k-means, escrito a mano en unas 30 líneas.
3. El canvas se agranda con `image-rendering: pixelated` para que cada píxel se vea como un cuadro.

Al pasar el mouse sobre la foto, o al tocarla en el celular, la resolución sube por pasos hasta llegar a la foto real.

## Lo demás

- Traducción sin librerías: el texto en español está en el HTML y el inglés en un objeto dentro de `script.js`. Los elementos traducibles llevan `data-i18n`.
- El índice de la izquierda marca la sección visible con `IntersectionObserver`.
- En el celular las dos columnas pasan a una sola.

## Correr en local

El canvas necesita que la página se sirva desde un servidor; abriendo el archivo con doble clic, el navegador no deja leer la foto.

```bash
git clone https://github.com/edrickamaya1-dotcom/edrick-cv.git
cd edrick-cv
npx serve .
```

## Licencia

El código es MIT. La foto y el contenido del CV son míos.
