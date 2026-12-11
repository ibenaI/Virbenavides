# HANDOFF.md

> Resumen de estado del proyecto. NO duplica el detalle de docs/TASKS.md ni docs/DECISIONS.md — los referencia. Si algo diverge entre este archivo y esos, esos archivos son la fuente de verdad. Actualizar este resumen al final de cada sesión de trabajo significativa.

---

## Resumen Ejecutivo

### Proyecto
- Nombre: Landing de Vir Benavides con carrito de consulta
- Cliente: Vir Benavides (@virbenavides_)
- Industria: velas de soja y aromas artesanales para el hogar
- Fecha de inicio: 2026-12-09
- Última actualización: 2026-12-10

### Objetivo Principal
Generar consultas de compra por WhatsApp ya ordenadas (productos, aromas y cantidades) para que Vir cotice y coordine el retiro en Olivos.

---

## Estado General

- [x] Discovery
- [x] Diseño
- [x] Desarrollo
- [x] Optimización (con contenido provisorio; repetir con fotos reales)
- [x] QA (aprobado para contenido provisorio; ver docs/QA_CHECKLIST.md)
- [x] Producción (https://virbenavides.vercel.app, sin dominio propio)
- [ ] Finalizado

### Progreso estimado
```txt
85% — sitio publicado, optimizado y auditado; falta contenido real (catálogo, blends, fotos) y dominio
```

---

## Qué se construyó

### Secciones implementadas
- [x] Header (menú en celular, carrito en compu)
- [x] Hero (Inicio)
- [x] Products (6 productos ficticios)
- [x] Refill
- [x] Fragancias (4 blends provisorios + cita)
- [x] Empresas
- [x] FAQ (dentro de Contacto)
- [x] Contact
- [x] Footer

### Funcionalidades
- [x] Responsive Layout
- [x] Mobile Navigation
- [x] Carrito de consulta (localStorage "vb-consulta", validación, pestañas sincronizadas, <dialog>)
- [x] CTA principal: WhatsApp con carrito + CTA directos de refill, empresas y general
- [ ] Analytics (trackEvent preparada en js/track.js, sin conectar)
- [x] SEO Metadata (title, description, Open Graph parcial)
- [x] Schema Markup (Store + FAQPage)
- [ ] Sitemap (requiere dominio)
- [x] Guía de pasos, etiqueta al agregar, vista previa del mensaje y recordatorio de WhatsApp (público mayor)
- [x] Página 404, apple-touch-icon, vercel.json
- [x] Robots

---

## Arquitectura

### Stack
HTML, CSS y JS puro (módulos ES), sin build. Ver AGENTS.md → "Stack y convenciones técnicas".
Servidor local: `python -m http.server 8000 -d site`.

### Deploy
Vercel, Root Directory `site`. Repositorio: https://github.com/ibenaI/Virbenavides

### Dominio
Pendiente.

---

## Sistema de Diseño
Ver docs/DESIGN_SYSTEM.md. Resumen rápido:

- Color primario: cacao #3B2A26 sobre crema #F7F1EC; acentos rosa #E4D3D3 y oro #C9A77C
- Tipografía principal: Playfair Display 500 (titulares) + Quicksand 500/600

## Componentes reutilizables
Ver docs/COMPONENT_LIBRARY.md.

---

## Decisiones importantes
Ver docs/DECISIONS.md. Las más relevantes para quien retoma:

1. Público mayormente adulto mayor (2026-12-10): texto de 18 px, áreas táctiles de 48 px, guía de pasos y feedback visible en cada acción. Cualquier cambio de UI debe respetarlo.
2. Tarjetas de producto escritas en el HTML; el carrito lee data-id, data-name, data-type y el select de aroma. El número de WhatsApp vive solo en js/config.js.
3. Si cambia el texto de un botón, actualizar la guía "Cómo hacer tu consulta" y la pregunta frecuente que lo nombran (y el JSON-LD FAQPage).

---

## Problemas conocidos

### Pendientes
Ver docs/TASKS.md → "Bugs".

### Limitaciones actuales
- Productos, blends, descripciones y fotos son provisorios (marcados con TODO en site/index.html).
- Canonical, og:url, og:image y url del JSON-LD comentados hasta tener dominio.
- El carrito no viaja entre navegadores (Instagram → Safari/Chrome).

---

## Tareas Pendientes
Ver docs/TASKS.md. Las 3 más urgentes:

1. Catálogo real (productos, formatos, aromas, descripciones) y blends con notas.
2. Fotos reales en AVIF/WebP con srcset.
3. Dominio + deploy; activar SEO comentado.

---

## Próximos pasos recomendados

### Corto plazo
- Cargar catálogo y fotos; deploy en Netlify o Cloudflare Pages.
- Conectar trackEvent a Plausible o Umami.

### Mediano plazo
- QA final (skills/quality-reviewer.md → design-critic.md) con contenido real.
- Medir: consultas enviadas, productos más agregados, % de visitas que agregan.

---

## SEO — estado actual
- [x] Title optimizado
- [x] Meta Description
- [ ] Open Graph (falta og:url y og:image: requieren dominio)
- [x] Schema
- [ ] Sitemap
- [x] Robots
- [ ] Canonical
- [x] Alt Text (provisorios, revisar con fotos reales)

## Performance — estado actual
- [ ] Imágenes optimizadas (placeholder SVG; plantilla lista en COMPONENT_LIBRARY.md)
- Lighthouse celular 2026-12-10: Rendimiento 99, Accesibilidad 100, Buenas prácticas 100, SEO 100 (LCP 2.0 s, CLS 0)
- [x] Lazy Loading
- [x] CLS controlado (width/height en todas las imágenes, fuentes con swap)
- [x] LCP optimizado (fetchpriority en el inicio, Playfair precargada)

## Accesibilidad — estado actual
- [x] Contraste AA (solo combinaciones aprobadas)
- [x] Navegación por teclado (dialog modal, Escape, foco devuelto)
- [x] Focus visible
- [x] Labels correctos
- [x] HTML semántico

## Conversión — estado actual
### CTA principal
"Agregar a la consulta" en cada producto → "Enviar consulta por WhatsApp" en el panel.

### Fricciones detectadas
Ver docs/DECISIONS.md.

---

## Recursos

### Figma
No hay.

### Canva
No hay diseño del sitio.

### Repositorio
https://github.com/ibenaI/Virbenavides

### Producción
https://virbenavides.vercel.app (dominio propio pendiente)

---

## Contexto para el próximo agente

### Si otro agente retoma este proyecto (cualquiera: Claude Code, Codex, u otro)
Debe leer en este orden (ver también AGENTS.md):

```txt
1. HANDOFF.md (este archivo)
2. context/PROJECT_CONTEXT.md
3. context/BRAND_CONTEXT.md
4. context/BUSINESS_GOALS.md
5. context/DESIGN_REFERENCE.md
6. docs/DESIGN_SYSTEM.md
7. docs/TASKS.md
```

### Instrucción de continuidad
Antes de realizar cambios:
1. Leer toda la documentación en el orden indicado.
2. Resumir el estado actual en una frase.
3. Consultar skills/ROUTER.md para identificar qué skill(s) aplican a la tarea pedida.
4. Proponer plan de acción.
5. Esperar aprobación para cambios mayores o que contradigan una decisión registrada en docs/DECISIONS.md.

---

## Resumen Final

- Estado del proyecto: publicado en Vercel, optimizado y auditado, con contenido provisorio.
- Qué funciona: todas las secciones, carrito con persistencia y envío por WhatsApp, guía paso a paso, etiqueta al agregar, vista previa del mensaje, CTA directos, menú, 404, accesibilidad de teclado y lector de pantalla.
- Qué falta: catálogo, blends y fotos reales; dominio y deploy; analítica.
- Riesgos: sin fotos reales el inicio pierde fuerza; el carrito se pierde si la visitante cambia de navegador.
- Próximas acciones recomendadas: cargar catálogo y fotos, publicar, conectar analítica.
