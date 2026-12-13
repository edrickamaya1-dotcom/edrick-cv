# edrick-cv

Mi CV en versión web: una sola página, bilingüe (ES/EN), con tema claro/oscuro y un avatar en **pixel art generado en el navegador**.

> *My résumé as a website: bilingual, light/dark theme, and a pixel-art avatar generated in the browser with Canvas.*

🔗 **En vivo:** _próximamente (Vercel)_

## Lo interesante

### Avatar en pixel art con Canvas

La foto no se edita a mano: `script.js` la convierte en pixel art cada vez que carga la página.

1. Recorta la cara de `assets/photo.jpg` y la dibuja en un canvas de **32×32 píxeles**.
2. Reduce los colores a una paleta de **10 colores con k-means**, implementado desde cero.
3. El canvas se agranda con `image-rendering: pixelated` para que cada píxel se vea como un bloque.
4. Al pasar el mouse (o tocar en el celular), la imagen sube de resolución paso a paso hasta la foto real.

### Otros detalles

- **Bilingüe sin librerías**: el HTML tiene el texto en español y `script.js` guarda un diccionario en inglés. La preferencia se recuerda con `localStorage`.
- **Tema claro/oscuro** que respeta `prefers-color-scheme`.
- **Índice lateral** que marca la sección visible con `IntersectionObserver`.
- **Accesible**: HTML semántico, foco visible, soporte de teclado en el avatar y `prefers-reduced-motion`.
- **Responsivo**: dos columnas en escritorio y una en el celular.

## Tecnologías

HTML · CSS (Grid, variables, `clip-path`) · JavaScript (Canvas API, IntersectionObserver) · Vercel

## Estructura

```
edrick-cv/
├── index.html            # Contenido (en español)
├── styles.css            # Diseño, temas y detalles pixel art
├── script.js             # Avatar, idioma, tema y navegación
├── assets/photo.jpg      # Foto original
└── CV_Edrick_Amaya.docx  # CV descargable
```

## Ejecutar en local

Es un sitio estático. Para que el canvas pueda leer la foto hay que abrirlo desde un servidor local, no con doble clic:

```bash
git clone https://github.com/edrickamaya1-dotcom/edrick-cv.git
cd edrick-cv
npx serve .
```

O usa la extensión **Live Server** de VS Code.

## Licencia

El código es [MIT](LICENSE). La foto y el contenido del CV son personales: por favor no los reutilices.
