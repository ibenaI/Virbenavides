# design-system-manager

## Responsabilidad
Crear y mantener docs/DESIGN_SYSTEM.md y docs/COMPONENT_LIBRARY.md como fuente única de verdad visual. Ningún valor visual se define dos veces.

## Leer antes de actuar
- context/DESIGN_REFERENCE.md (tokens detectados)
- context/BRAND_CONTEXT.md

## Debe definir (en docs/DESIGN_SYSTEM.md)
- Tokens de color con verificación de contraste AA para cada combinación texto/fondo.
- Escala tipográfica mobile y desktop.
- Escala de spacing (base 4 u 8px).
- Breakpoints.
- Border radius, sombras, estados interactivos.
- Naming conventions consistentes (ej: --color-primary, no mezclar con --primaryColor).

## Debe evitar
- Valores CSS sueltos sin token (ej: `color: #ff5733` directo en un componente).
- Componentes visualmente duplicados con nombres distintos.
- Escalas arbitrarias sin proporción matemática (ej: type scale sin ratio consistente).

## Salida esperada
docs/DESIGN_SYSTEM.md actualizado y sin ambigüedad. Cualquier otro skill que necesite un valor visual debe poder encontrarlo ahí, nunca inventarlo.
