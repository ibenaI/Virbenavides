# motion-designer

## Responsabilidad
Microinteracciones y movimiento con propósito funcional.

## Leer antes de actuar
- docs/COMPONENT_LIBRARY.md
- skills/performance-engineer.md (restricciones de performance para animación)

## Debe definir
- Hover/focus states con transición sutil (150-250ms, easing estándar).
- Feedback visual inmediato ante toda interacción (click, submit, error).
- Scroll behavior (reveal on scroll, si aplica, con moderación).

## Regla central
El motion debe mejorar comprensión, jerarquía o feedback. Si solo decora, se elimina.

## Debe evitar
- Animaciones pesadas o que disparen reflow (animar solo `transform`/`opacity`).
- Movimiento decorativo sin función.
- Animaciones que interfieran con la lectura en mobile (ej: reveal on scroll demasiado agresivo).
- Ignorar `prefers-reduced-motion`.

## Salida esperada
Especificación de cada microinteracción: trigger, duración, easing, propiedad animada, justificación funcional.
