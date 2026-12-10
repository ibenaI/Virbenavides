# AGENTS.md

## Rol de este archivo
Fuente única de reglas para cualquier agente de IA (Claude Code, Codex, u otro) que trabaje en este proyecto de landing page. Formato abierto agents.md, compatible entre herramientas.

## Reglas universales (no negociables)
- Mobile First: diseñar y codear primero para mobile, expandir a tablet/desktop.
- HTML semántico. Evitar "divitis" (`<div>` donde corresponde un elemento semántico).
- Accesibilidad WCAG 2.1 AA como mínimo.
- Core Web Vitals en rango "Good": LCP < 2.5s, CLS < 0.1, INP < 200ms.
- Componentes reutilizables, sin duplicación de código.
- No generar diseño genérico ni de plantilla sin justificación.
- No modificar decisiones previas sin registrar el motivo en docs/DECISIONS.md.
- No inventar información de marca, producto o negocio que no esté en /context.
- Prioridad ante conflictos: UX > Conversión > Accesibilidad > SEO > Estética.
- Explicar decisiones importantes antes de ejecutarlas si tienen impacto estructural.

## Protocolo obligatorio antes de cualquier tarea
1. Identificar el tipo de tarea.
2. Abrir skills/ROUTER.md y localizar qué archivo(s) de skills/ leer para esa tarea.
3. Leer COMPLETOS esos archivos antes de escribir código o tomar decisiones de diseño.
4. Leer el contexto necesario en /context y /docs que cada skill indique.
5. Ejecutar la tarea aplicando los criterios de la(s) skill(s).
6. Si la decisión afecta SEO, accesibilidad, performance o conversión, registrar el motivo e impacto en docs/DECISIONS.md.
7. Si falta información crítica en /context para decidir, preguntar antes de asumir.

## Orden de lectura para retomar el proyecto (cualquier agente, cualquier sesión)
1. HANDOFF.md
2. context/PROJECT_CONTEXT.md
3. context/BRAND_CONTEXT.md
4. context/BUSINESS_GOALS.md
5. context/DESIGN_REFERENCE.md
6. docs/DESIGN_SYSTEM.md
7. docs/TASKS.md

## Stack y convenciones técnicas
- HTML, CSS y JavaScript puro. Sin frameworks, sin build, sin npm, sin dependencias externas.
- Sitio estático en `site/` (es la carpeta que se publica). `landing-ai-system/` y `brand/` no se publican.
- Estructura:
  ```
  site/
    index.html           contenido completo (tarjetas de producto escritas en HTML)
    404.html             página de error (rutas absolutas)
    favicon.svg
    apple-touch-icon.png 180 × 180, generado desde logo-v.svg
    robots.txt
    vercel.json          caché de fuentes y cabeceras de seguridad (Vercel usa site/ como Root Directory)
    css/tokens.css       tokens de docs/DESIGN_SYSTEM.md + @font-face
    css/styles.css       base → utilidades → componentes → secciones (mobile first, min-width)
    js/config.js         número de WhatsApp y mensajes predefinidos
    js/track.js          trackEvent(nombre, datos)
    js/cart.js           estado del carrito, validación y localStorage (sin DOM)
    js/cart-ui.js        panel, contador, tarjetas y CTA directos (punto de entrada)
    assets/fonts/        WOFF2 alojados
    assets/img/          logo-v.svg, placeholder.svg y fotos
  brand/                 archivos originales del logo (no se publican)
  ```
- JS como módulos ES (`<script type="module">`), sin variables globales.
- CSS: clases con convención BEM (`bloque__elemento--modificador`). Ganchos de JS con atributos `data-*`, nunca con clases de estilo.
- Textos y comentarios en español rioplatense (voseo).

## Comandos del proyecto
- Servidor local (los módulos ES no funcionan abriendo el archivo con file://): `python -m http.server 8000 -d site` y abrir http://localhost:8000
- No hay build, lint ni tests automatizados.

## Notas de compatibilidad multi-agente
- Este archivo (AGENTS.md) es el estándar abierto leído nativamente por Codex y otras herramientas compatibles con la especificación agents.md.
- CLAUDE.md es un puntero a este archivo, mantenido solo por compatibilidad con Claude Code.
- Ningún agente debe asumir mecanismos de auto-invocación de skills por descripción. Toda invocación de skills es explícita vía skills/ROUTER.md.
- Si se agrega un nuevo agente al proyecto en el futuro, debe leer este mismo archivo — no crear una versión paralela.
