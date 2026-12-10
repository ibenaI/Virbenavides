# COMPONENT_LIBRARY.md

> Inventario vivo. Cada componente nuevo debe agregarse acá antes de darse por terminado.

Para cada componente documentar: variantes, props/opciones, estados (hover/focus/active/disabled), comportamiento responsive, y regla de reutilización (cuándo usarlo / cuándo no).

Estado: implementados y probados (etapas 1–3).

## Brand mark (`.brand-mark`)
`<span class="brand-mark" aria-hidden="true">`: la V por máscara CSS. Color por `--color-mark` del contexto (malva logo por defecto, crema en el pie). Siempre decorativa: va junto a texto con el nombre o el titular.

## Header (`.site-header`)
- Marca (`.brand`): V (`.brand-mark`) + "Vir Benavides" en texto; enlaza a `#inicio`.
- Navegación (`.site-nav`): botón "Menú" con `aria-expanded` en celular; lista visible en compu.
- Contiene el botón del carrito (ver abajo).
- Sin `transform`, `filter` ni `backdrop-filter`: crearían un bloque contenedor y romperían el `position: fixed` del botón del carrito en celular.

## Hero (`.hero`)
- Foto (`<picture>`, `fetchpriority="high"`, sin lazy) + degradado `--gradient-hero` + contenido en crema.
- Etiqueta `.label--on-photo`, h1, texto y un solo botón `.btn--inverse` ("Ver productos").

## CTA (botón) (`.btn`)
| Variante | Uso |
|---|---|
| `.btn--primary` | Acción principal sobre crema o rosa (Agregar a la consulta, Enviar consulta, WhatsApp de empresas y general) |
| `.btn--inverse` | Sobre cacao o foto (Ver productos, WhatsApp de refill) |
| `.btn--block` | Ancho completo (tarjetas, panel) |
| `.btn-link` | Acción secundaria con apariencia de enlace (Quitar, Vaciar) |

Altura mínima de 48 px (`.btn`) y 44 px (`.btn-link`). Un solo `.btn` principal por sección.

Enlaces a WhatsApp sin carrito: `<a class="btn" data-wa="refill|empresas|general" target="_blank" rel="noopener">`. cart-ui.js completa el `href` desde config.js y llama a `trackEvent`.

## Cards

### Product card (`.product-card`)
```html
<article class="product-card" data-id="…" data-name="…" data-type="…">
  <img> · <p class="label"> · <h3> · <p> descripción
  <form class="product-card__form" novalidate>
    <label for="aroma-ID"> · <select id="aroma-ID" name="aroma" required aria-describedby="aroma-ID-error">
    <p class="field-error" id="aroma-ID-error" hidden> · <button type="submit">Agregar a la consulta</button>
  </form>
</article>
```
- Celular (< 560 px): horizontal, foto de 120 px a la izquierda y formulario a todo el ancho abajo. Desde 560 px: vertical.
- Estados del botón: al agregar muestra "Agregado" con tilde durante 2 s (`.is-added`). Sin aroma: `aria-invalid="true"` en el select, mensaje visible y foco en el select.
- `data-id`: único, en minúsculas con guiones. Producto + aroma = una línea distinta en el carrito.
- La primera opción del select tiene `value=""` ("Elegí un aroma"). La última es "Que Vir lo elija".
- Para sumar un producto: copiar una tarjeta y cambiar `data-*`, el `id` del select y el del error.

### Blend card (`.blend-card`)
Foto, h3 con el nombre del blend y notas. Sin acción propia.

## Product section (`.product-grid`)
Lista `<ul role="list">` de tarjetas. 1 / 2 / 3 / 4 columnas (ver DESIGN_SYSTEM.md → Grid). Antes de la grilla, `.steps` (cómo pedir, 3 pasos); después, `.section-note` (precios por consulta).

## Section header (`.section-header`)
Etiqueta + h2 + `.gold-line` (+ texto opcional). Centrado por defecto; `--start` lo alinea a la izquierda en bloques de dos columnas.

## Split (`.split`)
Foto + contenido en dos columnas desde tablet; apilado en celular. `--reverse` invierte el orden en compu. Usado en Refill y Empresas.

## Benefits
No se usa.

## Testimonials
Cita `.quote` (`<figure>` + `<blockquote>` + `<figcaption>`) en Fragancias. "Hacé tu magia" siempre atribuida a las clientas.

## FAQ (`.faq`)
`<details>`/`<summary>` nativos: funcionan sin JS y con teclado.

## Contact / Form
`.cta-block`: V + h3 + texto + botón + `.contact-list` (retiro en Olivos, Instagram). Sin formulario.

## Footer (`.site-footer`)
Fondo cacao: V, firma "Aromas que vuelven.", handle y legal.

## Modals (`.cart-panel`)
- Botón de apertura `.cart-button[data-cart-open]` con contador `[data-cart-count]`.
- `<dialog id="consulta">` abierto con `showModal()`.
- Partes: encabezado con cerrar, estado vacío `[data-cart-empty]`, lista `[data-cart-lines]`, aclaraciones `#aclaraciones`, pie con enviar `[data-cart-send]` y vaciar con confirmación en línea.
- Las líneas se clonan desde `<template id="cart-line-template">`.
- Dos regiones `aria-live`: `[data-cart-status]` (página) y `[data-cart-status-panel]` (panel abierto: lo de afuera queda inerte).

## Reglas de reutilización
- No crear un componente nuevo si una variante del existente resuelve el caso.
- Toda variante nueva se documenta acá con su caso de uso.
- Ganchos de JS: siempre atributos `data-*`, nunca clases de estilo.
