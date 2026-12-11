# COMPONENT_LIBRARY.md

> Inventario vivo. Cada componente nuevo debe agregarse acá antes de darse por terminado.

Para cada componente documentar: variantes, props/opciones, estados (hover/focus/active/disabled), comportamiento responsive, y regla de reutilización (cuándo usarlo / cuándo no).

Estado: implementados y probados (etapas 1–3).

## Brand mark (`.brand-mark`)
`<span class="brand-mark" aria-hidden="true">`: la V por máscara CSS. Color por `--color-mark` del contexto (malva logo por defecto, crema en el pie). Siempre decorativa: va junto a texto con el nombre o el titular.

## Header (`.site-header`)
- Marca (`.brand`): solo la V (`.brand-mark`, 28 px de ancho) en un área de 48 × 48 px; el nombre va en `.visually-hidden` ("Vir Benavides, ir al inicio"); enlaza a `#inicio`.
- Botón del carrito: el texto `.cart-button__label` lleva un ajuste óptico de -0.1em (ver DECISIONS.md 2026-12-11).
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
Lista `<ul role="list">` de tarjetas. 1 / 2 / 3 columnas (ver DESIGN_SYSTEM.md → Grid). Antes de la grilla, la guía `.how-to`; después, `.section-note` (precios por consulta).

## Guía "Cómo hacer tu consulta" (`.how-to`, `#como-pedir`)
- `<section>` con h3, lista `.steps` (3 pasos numerados en círculos cacao) y `.how-to__tip` (ayuda para elegir aroma, enlace a Fragancias).
- Cada paso va dentro de un `<p>`: el `<li>` es una grilla y el texto suelto con `<strong>` se partiría en celdas.
- Los pasos nombran los botones tal cual aparecen en pantalla («Agregar a la consulta», «Tu consulta», «Enviar consulta por WhatsApp»). Si cambia un texto de botón, actualizar acá.
- Sin JS se oculta (nombra botones que no se ven) y queda el aviso `<noscript>`.

## Etiqueta "Agregado" (`.added-tip`, `[data-added-tip]`)
- Píldora cacao con tilde oro, pegada al botón del carrito con una flecha que lo señala. Solo confirma y muestra dónde quedó lo agregado; no tiene botones.
- Primera vez por navegador (`vb-etiqueta-vista` en localStorage): «Agregado. Lo encontrás acá, en «Tu consulta».», con modificador `--first` (puede ocupar dos líneas). Después: «Agregado a tu consulta» o «Ya tenés el máximo (99)».
- Se va sola a los 4 s (6 s la primera vez), con un scroll real (> 40 px), al tocar en cualquier lado (fase de captura, sin bloquear ese toque) o con Escape. Se oculta al abrir el panel.
- `pointer-events: none` y `aria-hidden="true"`: no tapa toques y el anuncio sale por `[data-cart-status]`.
- Celular: fija arriba del botón flotante, flecha hacia abajo. Compu (≥ 64rem): debajo del botón del encabezado, flecha hacia arriba.

## Section header (`.section-header`)
Etiqueta + h2 + `.gold-line` (+ texto opcional). Centrado por defecto; `--start` lo alinea a la izquierda en bloques de dos columnas.

## Split (`.split`)
Foto + contenido en dos columnas desde tablet; apilado en celular. `--reverse` invierte el orden en compu. Usado en Refill y Empresas.

## Benefits
No se usa.

## Testimonials
Cita `.quote` (`<figure>` + `<blockquote>` + `<figcaption>`) en Fragancias. "Hacé tu magia" siempre atribuida a las clientas.

## FAQ (`.faq`)
`<details>`/`<summary>` nativos: funcionan sin JS y con teclado. El JSON-LD `FAQPage` del `<head>` repite el mismo texto: si cambia una pregunta, actualizar los dos.

## Contact / Form
`.cta-block`: V + h3 + texto + botón + `.contact-list` (retiro en Olivos, Instagram). Sin formulario.

## Página 404 (`site/404.html`, `.not-found`)
V, etiqueta, h1, línea dorada, texto y «Volver al inicio». Usa rutas absolutas (`/css/…`) porque se sirve en cualquier dirección inexistente. `noindex`.

## Footer (`.site-footer`)
Fondo cacao: V, firma "Aromas que vuelven.", handle y legal.

## Modals (`.cart-panel`)
- Botón de apertura `.cart-button[data-cart-open]` con contador `[data-cart-count]`.
- `<dialog id="consulta">` abierto con `showModal()`.
- Partes: encabezado con `.close-button` («Cerrar» con texto visible), estado vacío `[data-cart-empty]`, lista `[data-cart-lines]`, aclaraciones `#aclaraciones` con ayuda visible `.field-hint` (sin placeholder), explicación `.cart-panel__hint` («Ahí tocá Enviar»), vista previa `.message-preview` (`<details>` con el mensaje exacto), pie fijo con enviar `[data-cart-send]`, recordatorio `.cart-sent` y vaciar con confirmación en línea.
- `.cart-sent` aparece después de tocar «Enviar consulta» («¿Se abrió WhatsApp? Tocá Enviar ahí…») y se oculta si la consulta cambia.
- El pie fijo lleva solo lo esencial para no achicar el área de revisión en celulares chicos.
- Las líneas se clonan desde `<template id="cart-line-template">`.
- Dos regiones `aria-live`: `[data-cart-status]` (página) y `[data-cart-status-panel]` (panel abierto: lo de afuera queda inerte).

## Imágenes (plantilla para cargar las fotos reales)
Exportar cada foto en AVIF y WebP, en dos anchos, y reemplazar el `<img>` del placeholder por:

```html
<!-- Foto de producto 3:4 (tarjeta). Mismo patrón para blends, Refill y Empresas. -->
<picture>
  <source type="image/avif" srcset="assets/img/vela-formato-1-480.avif 480w, assets/img/vela-formato-1-960.avif 960w"
          sizes="(min-width: 48rem) 33vw, (min-width: 35rem) 50vw, 7.5rem">
  <source type="image/webp" srcset="assets/img/vela-formato-1-480.webp 480w, assets/img/vela-formato-1-960.webp 960w"
          sizes="(min-width: 48rem) 33vw, (min-width: 35rem) 50vw, 7.5rem">
  <img class="product-card__img" src="assets/img/vela-formato-1-960.webp" width="960" height="1280"
       loading="lazy" decoding="async" alt="Descripción de lo que se ve en la foto">
</picture>
```

- Inicio: misma estructura, sin `loading="lazy"`, con `fetchpriority="high"`, anchos 800w y 1600w, `sizes="100vw"`. Encuadre con el producto arriba y aire abajo para el titular.
- `width`/`height` con la proporción real (evita saltos de diseño). La clase va en el `<img>`, no en el `<picture>`.
- Alt: describe la escena (producto, superficie, luz); sin "imagen de" ni palabras clave repetidas.
- Herramienta sugerida sin instalar nada: squoosh.app (AVIF calidad ~50, WebP ~75).
- Si se cambia el archivo de una fuente, cambiarle el nombre: `vercel.json` la cachea un año como inmutable.

## Reglas de reutilización
- No crear un componente nuevo si una variante del existente resuelve el caso.
- Toda variante nueva se documenta acá con su caso de uso.
- Ganchos de JS: siempre atributos `data-*`, nunca clases de estilo.
