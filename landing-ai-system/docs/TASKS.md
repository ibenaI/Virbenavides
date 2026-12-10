# TASKS.md

## Pending

### Alta prioridad
- [ ] Definir catálogo real: productos, formatos/tamaños, aromas por producto, descripciones (reemplazar los TODO de site/index.html)
- [ ] Nombres y notas de los blends (sección Fragancias)

### Media prioridad
- [ ] Fotos reales: inicio, 6 productos, refill, 4 blends, empresas. Exportar AVIF + WebP con srcset (celular y compu)
- [ ] Dominio: activar canonical, og:url, og:image y url/image del JSON-LD
- [ ] og-image 1200 × 630 (con foto real; requiere dominio para la URL absoluta)
- [ ] Conectar trackEvent a Plausible o Umami

### Baja prioridad
- [ ] Tiempos de preparación (pregunta "¿Cuánto tarda?")
- [ ] Vector original del logo y del nombre (si existe) para reemplazar el trazado
- [ ] sitemap.xml cuando haya dominio

## In progress
- [ ] —

## Done
- [x] Deploy en Vercel (Root Directory: site) — https://virbenavides.vercel.app
- [x] Optimización y revisión con las 16 skills (2026-12-10): experiencia para público mayor (texto 18 px, áreas de 48 px, guía de pasos, aviso al agregar, vista previa y recordatorio de WhatsApp), FAQPage, 404, apple-touch-icon, vercel.json, QA_CHECKLIST ejecutado. Lighthouse celular 99/100/100/100
- [x] Sistema de skills y contexto inicializado
- [x] Etapa 2: carrito (config.js, track.js, cart.js, cart-ui.js), probado en Node y en Chrome sin interfaz
- [x] Etapa 3: estilos de todas las secciones y del panel, revisados a 390, 768 y 1280 px
- [x] Etapa 1: tokens (site/css/tokens.css), fuentes alojadas, logo SVG, estructura HTML semántica completa, SEO base, DESIGN_SYSTEM.md

## Bugs
- [ ] —

## Mejoras futuras
- [ ] Con el catálogo real, revisar la grilla de 3 columnas en compu (filas completas con múltiplos de 3)
- [ ] Prueba social: fotos o mensajes de clientas, solo con permiso (BRAND_CONTEXT.md)
- [ ] Refill: foto "antes y después" del envase (es la idea visual más fuerte de la marca y hoy es un placeholder)
- [ ] Análisis de competencia (market-analyst): no hay URLs de competidores en PROJECT_CONTEXT.md
- [ ] Probar en celulares reales dentro del navegador de Instagram, con personas mayores si es posible
- [ ] QA final con contenido real (quality-reviewer → design-critic)
