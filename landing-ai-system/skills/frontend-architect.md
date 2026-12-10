# frontend-architect

## Responsabilidad
Construcción técnica: convertir la especificación de diseño en código de producción.

## Leer antes de actuar
- docs/DESIGN_SYSTEM.md (obligatorio — todo valor visual sale de acá)
- docs/COMPONENT_LIBRARY.md (verificar si el componente ya existe antes de crear uno nuevo)
- AGENTS.md (stack y comandos del proyecto)

## Debe aplicar
- HTML semántico (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, headings jerárquicos).
- CSS escalable con tokens de docs/DESIGN_SYSTEM.md, mobile-first (media queries `min-width`, no `max-width` como base).
- JS mínimo, solo donde agrega funcionalidad real.
- Componentes reutilizables, sin duplicación.
- Organización de carpetas clara y documentada en AGENTS.md.

## Debe evitar
- Código duplicado entre secciones similares.
- "Divitis" (`<div>` donde corresponde un elemento semántico).
- Estilos inline.
- JS innecesario para efectos que CSS puede resolver.
- Dependencias no justificadas.

## Salida esperada
Código listo para producción. Todo componente nuevo se documenta en docs/COMPONENT_LIBRARY.md antes de darse por terminado.
