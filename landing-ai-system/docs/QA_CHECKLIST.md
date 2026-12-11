# QA_CHECKLIST.md

> Ejecutar antes de marcar el proyecto como "Finalizado" en HANDOFF.md. Ver skills/quality-reviewer.md.

## Última ejecución: 2026-12-10 (quality-reviewer)
Probado en Chrome sin interfaz a 320, 360, 390, 768 y 1280 px (40 pruebas automáticas de flujo, teclado y foco; 0 errores de consola) y con Lighthouse en celular sobre el servidor local: Rendimiento 99 · Accesibilidad 100 · Buenas prácticas 100 · SEO 100.

**Veredicto: aprobado para contenido provisorio.** No aprobado para "Finalizado" hasta cerrar los ítems pendientes de contenido real y dominio (marcados con ⏳).

Leyenda: [x] cumple · [ ] pendiente · ⏳ depende de dominio o contenido real · N/A no aplica.

## UX
- [x] Flujo de lectura claro en mobile
- [x] Jerarquía visual sin ambigüedad
- [x] CTA principal identificable en menos de 3 segundos (cada tarjeta: «Agregar a la consulta»; guía de 3 pasos arriba de la grilla)

## UI
- [x] Consistencia de espaciado según docs/DESIGN_SYSTEM.md (todo por token)
- [x] Sin elementos huérfanos o desalineados (grilla de 3 columnas en compu; pasos alineados)
- [x] Estados hover/focus/active en todos los interactivos

## Responsive
- [x] Mobile (320-480px) — probado a 320, 360 y 390 px
- [x] Tablet (768-1024px)
- [x] Desktop (1280px+)
- [x] Sin scroll horizontal no intencional
- [ ] ⏳ Imágenes con srcset / tamaños correctos por breakpoint — hoy son placeholders; ver plantilla en COMPONENT_LIBRARY.md

## SEO
- [x] Title único y descriptivo (53 caracteres)
- [x] Meta description (158 caracteres)
- [x] Un solo H1
- [x] Jerarquía H2/H3 lógica, no decorativa
- [x] Alt text descriptivo en todas las imágenes (provisorio; revisar con fotos reales)
- [ ] ⏳ Open Graph configurado — falta og:url y og:image (requieren URL absoluta)
- [x] Schema markup si aplica (Store + FAQPage)
- [ ] ⏳ Canonical configurado
- [ ] ⏳ sitemap.xml
- [x] robots.txt

## Accesibilidad (WCAG AA)
- [x] Contraste 4.5:1 texto normal / 3:1 texto grande (solo combinaciones aprobadas; degradado del inicio cubre todo el texto)
- [x] Navegación completa por teclado (panel modal, Escape, foco devuelto, etiqueta "Agregado" se cierra con Escape)
- [x] Focus visible
- [x] Labels correctos en formularios (sin placeholder como label)
- [x] ARIA solo donde es necesario
- [x] Áreas táctiles ≥44×44px (el sitio usa 48 px como mínimo)

## Performance
- [x] LCP < 2.5s (2.0 s, celular simulado)
- [x] CLS < 0.1 (0)
- [x] INP < 200ms (TBT 0 ms; JS mínimo)
- [ ] ⏳ Imágenes optimizadas (WebP/AVIF) — placeholders
- [x] Lazy loading en contenido below-the-fold
- [x] Fuentes optimizadas (font-display: swap, WOFF2, precarga)
- [x] JS no bloqueante (módulos ES, diferidos)

## Conversión
- [x] CTA principal visible sin scroll en mobile (botón «Tu consulta» siempre visible; «Ver productos» en el inicio)
- [x] Sin fricción innecesaria en el formulario (un select por producto; aclaraciones opcionales)
- [ ] ⏳ Prueba social presente y creíble — no hay testimonios con permiso todavía (no se inventan)

## Código
- [x] HTML semántico
- [x] Sin estilos inline
- [x] Sin código duplicado (las 6 tarjetas repiten marcado de contenido, a propósito: indexables sin JS)
- [x] Componentes documentados en docs/COMPONENT_LIBRARY.md

## Navegación y links
- [x] Todos los links funcionan (anclas verificadas; WhatsApp con número de config.js)
- [x] Página 404 configurada (site/404.html)

## Formularios
- [x] Validación client-side (aroma obligatorio, cantidades 1–99, datos guardados validados)
- N/A Validación server-side — no hay servidor; el envío es un enlace a WhatsApp
- [x] Mensajes de error claros
- N/A Protección anti-spam — no hay formulario que llegue a un servidor

## Analytics
- [ ] Plausible / Umami instalado — trackEvent preparada en js/track.js
- [x] Eventos de conversión definidos (consulta_enviada, whatsapp_refill, whatsapp_empresas, whatsapp_general, producto_agregado)

## Deploy
- N/A Variables de entorno configuradas — no se usan
- [ ] ⏳ Dominio apuntando correctamente
- [x] HTTPS activo (Vercel)
