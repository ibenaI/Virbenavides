# TASKS.md

## Pending

### Alta prioridad
- [ ] Definir catálogo real: productos, formatos/tamaños, aromas por producto, descripciones (reemplazar los TODO de site/index.html)
- [ ] Nombres y notas de los blends (sección Fragancias)

### Media prioridad
- [ ] Fotos reales: inicio, 6 productos, refill, 4 blends, empresas. Exportar AVIF + WebP con srcset (celular y compu)
- [ ] Dominio: activar canonical, og:url, og:image y url/image del JSON-LD
- [ ] og-image 1200 × 630 y apple-touch-icon 180 × 180
- [ ] Conectar trackEvent a Plausible o Umami
- [ ] Deploy de la carpeta site/ (Netlify / Cloudflare Pages / GitHub Pages)

### Baja prioridad
- [ ] Tiempos de preparación (pregunta "¿Cuánto tarda?")
- [ ] Vector original del logo y del nombre (si existe) para reemplazar el trazado
- [ ] sitemap.xml cuando haya dominio

## In progress
- [ ] —

## Done
- [x] Sistema de skills y contexto inicializado
- [x] Etapa 2: carrito (config.js, track.js, cart.js, cart-ui.js), probado en Node y en Chrome sin interfaz
- [x] Etapa 3: estilos de todas las secciones y del panel, revisados a 390, 768 y 1280 px
- [x] Etapa 1: tokens (site/css/tokens.css), fuentes alojadas, logo SVG, estructura HTML semántica completa, SEO base, DESIGN_SYSTEM.md

## Bugs
- [ ] —

## Mejoras futuras
- [ ] Con el catálogo real, revisar si la grilla de 4 columnas en compu deja filas incompletas (hoy 6 productos: 4 + 2)
- [ ] QA final con contenido real (quality-reviewer → design-critic)
