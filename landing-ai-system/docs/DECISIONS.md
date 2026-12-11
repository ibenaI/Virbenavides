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

## 2026-12-10

Decision:
Adaptar la experiencia a un público mayormente adulto mayor (dato del cliente): texto de lectura de 18 px como mínimo (escala 1.2 en celular, 1.25 en compu), áreas táctiles de 48 px como mínimo (56 px en botones principales) y encabezado de 72 px.

Reason:
Legibilidad y precisión al tocar. WCAG pide 44 px; se deja margen para manos menos precisas y vista cansada.

Alternatives considered:
Mantener 16 px y 44 px (cumple AA, pero queda justo para este público).

Impact:
Accesibilidad y UX. Las páginas son algo más largas; se compensa con la tarjeta horizontal de producto en celular.

Affected files:
site/css/tokens.css, docs/DESIGN_SYSTEM.md

## 2026-12-10

Decision:
Guía didáctica en todo el recorrido:
- Bloque "Cómo hacer tu consulta" con 3 pasos que nombran los botones tal cual aparecen en pantalla, más una ayuda para elegir aroma.
- Aviso visible al agregar ("Agregado a tu consulta") con "Ver mi consulta" y "Seguir eligiendo". Dura 8 s y se pausa con foco o puntero.
- En el panel: explicación de que en WhatsApp falta tocar Enviar, vista previa del mensaje y recordatorio después de tocar "Enviar consulta".
- Botón "Cerrar" con texto visible; ayuda visible en el campo de aclaraciones (sin placeholder).
- Preguntas frecuentes nuevas: "¿Cómo hago una consulta?" y "¿Y si no uso WhatsApp?".

Reason:
El punto de mayor pérdida es que la persona abra WhatsApp y no toque Enviar. El contador solo no alcanza para que todas las personas noten que algo se agregó. Los íconos solos no se entienden igual en todas las edades.

Alternatives considered:
Abrir el panel automáticamente al agregar (interrumpe la elección de más productos). Animaciones de aparición al hacer scroll (descartadas: desorientan y retrasan la lectura; motion-designer pide que el movimiento tenga función).

Impact:
Conversión: menos consultas que se quedan sin enviar. UX y accesibilidad: feedback visible y anunciado a lectores de pantalla.

Affected files:
site/index.html, site/js/cart-ui.js, site/css/styles.css

## 2026-12-10

Decision:
Grilla de productos de 3 columnas en compu (no 4, como sugería DESIGN_REFERENCE.md).

Reason:
Con el texto más grande, 4 tarjetas quedan angostas; con 6 productos, 4 columnas dejaban una fila de 2 huérfana (hallazgo de design-critic).

Alternatives considered:
4 columnas desde 1440 px — se descarta hasta conocer el catálogo real.

Impact:
UI y legibilidad. Revisar cuando esté el catálogo final.

Affected files:
site/css/styles.css, docs/DESIGN_SYSTEM.md

## 2026-12-10

Decision:
SEO y técnica sin dominio: title de 53 caracteres, description de 158, JSON-LD FAQPage (mismo texto que las preguntas de Contacto), apple-touch-icon, página 404 propia, precarga de las dos fuentes y vercel.json con caché de un año para las fuentes y cabeceras de seguridad. Canonical, og:url, og:image y sitemap siguen pendientes de dominio.

Reason:
Criterios de seo-specialist y performance-engineer. El degradado del inicio se amplió para cubrir todo el bloque de texto (accessibility-auditor: contraste sobre cualquier foto).

Alternatives considered:
Minificar CSS y JS — ahorra ~20 KB pero agrega un paso de build que el proyecto excluye; Vercel ya comprime.

Impact:
Lighthouse celular (servidor local): Rendimiento 99, Accesibilidad 100, Buenas prácticas 100, SEO 100. LCP 2.0 s, CLS 0, TBT 0 ms.

Affected files:
site/index.html, site/404.html, site/vercel.json, site/apple-touch-icon.png, site/css/tokens.css

## 2026-12-11

Decision:
Ajustes pedidos por el cliente:
- Encabezado: solo la V del logo, sin el nombre visible (el enlace conserva "Vir Benavides, ir al inicio" para lectores de pantalla; área táctil 48 × 48 px).
- Inicio: fondo provisorio propio (assets/img/hero-placeholder.svg), V sobre rosa sin el texto "Foto pendiente"; alt vacío por ser decorativo. Las fotos de producto mantienen el placeholder con texto.
- Copy de Refill: "Vir la rellena" en lugar de "Vir Benavides la rellena". Excepción a la regla de BRAND_CONTEXT.md (la marca habla de sí misma en tercera persona como "Vir Benavides") porque en el servicio de refill el cliente prefiere la cercanía de "Vir". El resto del sitio no cambia.
- Guía de pasos: "o seleccioná «Que Vir lo elija»" (voseo, como el resto del sitio).
- Botón del carrito: ajuste óptico de -0.1em al texto "Tu consulta". La caja estaba centrada, pero las minúsculas ocupan la mitad baja de la línea y el texto se percibía bajo (2 px). Medido: centro de minúsculas 36.1 px vs. centro del botón 36 px.
- Compu: 48 px entre el título "Cómo hacer tu consulta" y los pasos (antes 24).

Reason:
Pedido del cliente (2026-12-11).

Alternatives considered:
Para el botón, agregar padding abajo — movía también el ícono y el número, que sí estaban centrados.

Impact:
UI y marca. Accesibilidad sin cambios (nombre accesible del logo, alt vacío en imagen decorativa).

Affected files:
site/index.html, site/css/styles.css, site/assets/img/hero-placeholder.svg

## 2026-12-11

Decision:
El aviso grande "Agregado a tu consulta" (con «Ver mi consulta» y «Seguir eligiendo», 8 s) se reemplaza por una etiqueta chica pegada al botón del carrito, con flecha que lo señala:
- Primera vez por navegador, texto explicativo: «Agregado. Lo encontrás acá, en «Tu consulta».» (6 s). Después: «Agregado a tu consulta» (4 s).
- Se cierra sola, con un scroll real (> 40 px), al tocar en cualquier lado (sin bloquear ese toque) o con Escape. No tiene botones ni recibe toques.
- Se eliminan los tokens --toast-duration y --z-toast; nuevo --z-tip.

Reason:
Pedido del cliente: en celular el aviso tapaba media pantalla y obligaba a cerrarlo para seguir eligiendo. La etiqueta confirma sin interrumpir y, apuntando al botón, enseña dónde queda lo agregado, que es lo que necesita el público mayor. La versión larga solo la primera vez evita repetir una explicación ya aprendida.

Alternatives considered:
Mantener el aviso con menos duración (seguía tapando). Solo el rebote del contador (poco visible para el público mayor). Etiqueta fija sin texto explicativo (no enseña dónde mirar).

Impact:
UX y accesibilidad: el anuncio para lectores de pantalla sigue saliendo por la región aria-live de la página; la etiqueta es aria-hidden. Se pierde el atajo «Ver mi consulta» del aviso; el botón del carrito, señalado por la flecha, cumple esa función.

Affected files:
site/index.html, site/js/cart-ui.js, site/css/styles.css, site/css/tokens.css, landing-ai-system/docs/COMPONENT_LIBRARY.md, landing-ai-system/docs/DESIGN_SYSTEM.md
