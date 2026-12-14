# Sport Action — Plantilla demo

Landing page para negocio local, hecha con **HTML, CSS y JavaScript puro** (sin frameworks ni dependencias).

**Estilo:** Enérgico en negro y lima, tipografía itálica condensada y cortes diagonales.

## Qué incluye
- Cinta animada con promociones.
- Selector **¿Cuál es tu meta?** (correr, gimnasio, fútbol, yoga) que filtra el kit de productos.
- Tarjetas con **tallas o variantes seleccionables**; el mensaje de WhatsApp incluye la talla elegida.
- Banda de promoción y **guía de tallas** de calzado (Perú / US / EU / cm).
- Productos ilustrados en SVG tipo sticker (no requiere fotos).
- Botón flotante y enlaces a **WhatsApp** con mensajes ya escritos.
- Menú móvil, diseño adaptable a celular, tablet y escritorio, y animaciones suaves (se desactivan si el usuario prefiere menos movimiento).
- Mapa de Google, horarios y redes sociales.

## Cómo personalizar
Todo se edita en **`config/site-config.js`**, sin tocar el HTML:

- Nombre, teléfono, WhatsApp (`whatsapp: '51XXXXXXXXX'`), correo, dirección y horarios.
- `openingHours`: horario real para el indicador *Abierto / Cerrado* (0 = domingo).
- `social`: deja el valor vacío (`''`) para ocultar una red.
- `goals`: metas del selector.
- `products`: nombre, `goals`, `icon` (shoe, cleat, dumbbell, tub, leggings, shirt, ball, mat, bottle), `color`, precio, `sizes`, `badge` y `oldPrice` opcionales.
- `ticker` y `promo`.
- `messages`: textos que se envían por WhatsApp.

Los colores y la tipografía están al inicio de `css/style.css` (variables `:root`).

## Estructura
```
index.html
config/site-config.js   ← datos del negocio
css/style.css           ← estilos
css/responsive.css      ← celular y tablet
js/main.js              ← menú, WhatsApp, horario, formularios (común)
js/catalog.js           ← secciones propias de este rubro
js/contact.js           ← ayudas del formulario
assets/                 ← logo e ilustraciones
```

## Publicar
Sube la carpeta tal cual (con `index.html` en la raíz) a GitHub y conéctala a Cloudflare Pages: sin comando de build y con el directorio de salida `/`.

---
Negocio ficticio de demostración · Plantilla de [SumaqCodeStudio](https://sumaqcodestudio.com/)
