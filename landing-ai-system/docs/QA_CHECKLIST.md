# QA_CHECKLIST.md

> Ejecutar antes de marcar el proyecto como "Finalizado" en HANDOFF.md. Ver skills/quality-reviewer.md.

## UX
- [ ] Flujo de lectura claro en mobile
- [ ] Jerarquía visual sin ambigüedad
- [ ] CTA principal identificable en menos de 3 segundos

## UI
- [ ] Consistencia de espaciado según docs/DESIGN_SYSTEM.md
- [ ] Sin elementos huérfanos o desalineados
- [ ] Estados hover/focus/active en todos los interactivos

## Responsive
- [ ] Mobile (320-480px)
- [ ] Tablet (768-1024px)
- [ ] Desktop (1280px+)
- [ ] Sin scroll horizontal no intencional
- [ ] Imágenes con srcset / tamaños correctos por breakpoint

## SEO
- [ ] Title único y descriptivo (<60 caracteres)
- [ ] Meta description (<160 caracteres)
- [ ] Un solo H1
- [ ] Jerarquía H2/H3 lógica, no decorativa
- [ ] Alt text descriptivo en todas las imágenes
- [ ] Open Graph configurado
- [ ] Schema markup si aplica
- [ ] Canonical configurado
- [ ] sitemap.xml
- [ ] robots.txt

## Accesibilidad (WCAG AA)
- [ ] Contraste 4.5:1 texto normal / 3:1 texto grande
- [ ] Navegación completa por teclado
- [ ] Focus visible
- [ ] Labels correctos en formularios
- [ ] ARIA solo donde es necesario
- [ ] Áreas táctiles ≥44×44px

## Performance
- [ ] LCP < 2.5s
- [ ] CLS < 0.1
- [ ] INP < 200ms
- [ ] Imágenes optimizadas (WebP/AVIF)
- [ ] Lazy loading en contenido below-the-fold
- [ ] Fuentes optimizadas (font-display: swap)
- [ ] JS no bloqueante

## Conversión
- [ ] CTA principal visible sin scroll en mobile
- [ ] Sin fricción innecesaria en el formulario
- [ ] Prueba social presente y creíble

## Código
- [ ] HTML semántico
- [ ] Sin estilos inline
- [ ] Sin código duplicado
- [ ] Componentes documentados en docs/COMPONENT_LIBRARY.md

## Navegación y links
- [ ] Todos los links funcionan
- [ ] Página 404 configurada

## Formularios
- [ ] Validación client-side y server-side
- [ ] Mensajes de error claros
- [ ] Protección anti-spam

## Analytics
- [ ] GA4 / píxel instalado
- [ ] Eventos de conversión configurados

## Deploy
- [ ] Variables de entorno configuradas
- [ ] Dominio apuntando correctamente
- [ ] HTTPS activo
