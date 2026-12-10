# DECISIONS.md

> Registro histórico de decisiones importantes. No se borra, solo se agrega. Es la fuente de verdad — HANDOFF.md solo resume, no duplica.

## Formato

```md
## YYYY-MM-DD

Decision:

Reason:

Alternatives considered:

Impact:
UX / UI / SEO / Accessibility / Performance / Conversion — explicar

Affected files:
```

## Ejemplo

```md
## 2026-07-01

Decision:
Use a single primary CTA in the hero.

Reason:
Avoid decision overload on mobile.

Alternatives considered:
Two CTAs side by side (primary + secondary) — descartado por competir visualmente en pantallas chicas.

Impact:
Conversion: mejora la claridad de la acción esperada.
UX: reduce carga cognitiva en el primer scroll.

Affected files:
components/Hero
```

---

(registrar decisiones nuevas debajo de esta línea)

## 2026-12-09

Decision:
Empresas va como sección propia (antes pendiente en PROJECT_CONTEXT.md).

Reason:
Pedido explícito del cliente. Temporada alta de regalos corporativos; CTA propio de WhatsApp medible por separado.

Alternatives considered:
Bloque dentro de Contacto — descartado por perder visibilidad en la temporada de fin de año.

Impact:
Conversión: tercer canal de WhatsApp con evento propio. UX: una sección más en el menú.

Affected files:
site/index.html

## 2026-12-09

Decision:
Las objeciones (envíos, precios, recipientes, duración) se responden con preguntas frecuentes (`<details>`) dentro de Contacto, más una nota bajo la grilla de productos ("Los precios se pasan por consulta…") y tres pasos de "cómo pedir" al inicio de Productos.

Reason:
BUSINESS_GOALS.md pide responderlas de antemano y el orden de secciones no tiene FAQ.

Alternatives considered:
Sección FAQ propia — descartada para no alterar el orden de secciones acordado.

Impact:
Conversión: la duda de precios se responde justo donde se decide agregar. UX: menos mensajes repetidos a Vir.

Affected files:
site/index.html

## 2026-12-09

Decision:
La "V" del logo se usa como SVG trazado automáticamente del PNG original (brand/logo-v-recortado.png), no redibujado. El nombre "Vir Benavides" del encabezado es texto en Quicksand.

Reason:
SVG: nítido en cualquier densidad, 850 bytes, recoloreable con currentColor (crema sobre cacao). La regla prohíbe reescribir la V con una fuente; el trazado conserva la forma original (coincidencia 99.7 % por píxel).

Alternatives considered:
Usar el PNG — más pesado, borroso en pantallas de alta densidad y sin cambio de color. Usar el JPG con texto — tiene fondo rosa fijo.

Impact:
Performance y UI. Pendiente: si existe el vector original del diseñador, reemplazar.

Affected files:
site/assets/img/logo-v.svg, site/favicon.svg, site/assets/img/placeholder.svg

## 2026-12-09

Decision:
Botón único del carrito: flotante abajo a la derecha en celular y dentro del encabezado en compu. Al agregar un producto no se abre el panel. No se vacía el carrito al enviar la consulta. El aroma es obligatorio, con la opción "Que Vir lo elija".

Reason:
Zona del pulgar en celular; seguir recorriendo sin interrupciones; poder reenviar si WhatsApp no abrió. "Que Vir lo elija" refleja el hábito de las clientas sin usar "Hacé tu magia" como CTA.

Alternatives considered:
Abrir el panel al agregar (interrumpe); vaciar al enviar (se pierde el pedido si falla la apertura de WhatsApp).

Impact:
UX y Conversión. Accesibilidad: el contador se anuncia con una frase completa en una región aria-live aparte.

Affected files:
site/index.html, site/js/cart-ui.js

## 2026-12-09

Decision:
Los enlaces directos de WhatsApp (refill, empresas, general) tienen como href inicial el Instagram de la marca; JS los reemplaza con el número de js/config.js.

Reason:
El número vive en un solo lugar. Sin JS el enlace sigue llevando a un canal válido.

Alternatives considered:
Escribir el número en cada href del HTML — duplica el dato.

Impact:
Conversión (sin enlaces rotos). Mantenimiento.

Affected files:
site/index.html, site/js/config.js

## 2026-12-09

Decision:
Canonical, og:url, og:image y url del JSON-LD quedan comentados hasta tener dominio.

Reason:
Un canonical a un dominio inexistente es peor que no tenerlo.

Alternatives considered:
Canonical relativo — válido pero ambiguo si el sitio se publica en un subdominio temporal.

Impact:
SEO: activar antes de producción.

Affected files:
site/index.html

## 2026-12-09

Decision:
La V decorativa se muestra con máscara CSS (`.brand-mark`) en lugar de `<img>`. Corrige la decisión anterior sobre el logo: un SVG usado como `<img>` no hereda `currentColor` y se vería negro.

Reason:
Un solo archivo SVG con el color tomado de los tokens (malva logo sobre claros, crema en el pie).

Alternatives considered:
Dos SVG con colores distintos — duplica el recurso.

Impact:
UI. Accesibilidad: la V es decorativa (`aria-hidden`), siempre junto al nombre o un titular.

Affected files:
site/index.html, site/css/styles.css, site/assets/img/logo-v.svg

## 2026-12-09

Decision:
En celular (< 560 px) la tarjeta de producto es horizontal: foto chica a la izquierda, texto a la derecha y formulario abajo. Desde 560 px vuelve a ser vertical.

Reason:
Con seis fotos 3:4 a todo el ancho, Productos ocupaba unos 4200 px de scroll en celular. La foto sigue siendo la protagonista en tablet y compu.

Alternatives considered:
Dos columnas en celular — el selector y el botón quedan apretados a 360 px.

Impact:
UX: menos scroll hasta Refill y Empresas. Conversión: el botón de agregar queda más cerca del producto.

Affected files:
site/css/styles.css

## 2026-12-09

Decision:
Interfaz sin JS: clase `no-js` en `<html>` que un script inline cambia a `js`. Sin JS se ocultan el botón del carrito y los formularios de producto (no funcionarían), y el menú se muestra como fila desplazable.

Reason:
Las tarjetas, textos y preguntas frecuentes siguen visibles e indexables; no se muestran controles rotos.

Alternatives considered:
Mostrar todo igual — botones que no hacen nada.

Impact:
UX y SEO.

Affected files:
site/index.html, site/css/styles.css
