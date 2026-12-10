# ROUTER.md

> Mapa explícito de invocación de skills. Ningún agente debe asumir auto-disparo por descripción: este archivo reemplaza ese mecanismo con instrucciones explícitas, válidas para cualquier agente (Claude Code, Codex, u otro).

## Cómo usar este archivo
1. Identificá qué tipo de tarea vas a hacer.
2. Buscá la fila correspondiente en la tabla.
3. Leé COMPLETOS los archivos de skills/ indicados, en el orden dado.
4. Si la tarea no encaja en ninguna fila, leé skills/creative-director.md primero para decidir qué skills aplican.

## Tabla de invocación

| Tarea | Skills a leer (en orden) |
|---|---|
| Nuevo proyecto / discovery | market-analyst.md → brand-guardian.md |
| Definir estrategia y objetivos | creative-director.md → conversion-optimizer.md |
| Traducir Figma/Canva a especificación de código | figma-canva-interpreter.md |
| Definir/actualizar tokens visuales | design-system-manager.md |
| Diseñar una sección (UX/UI) | ux-ui-designer.md |
| Definir narrativa y orden de secciones | visual-storytelling.md |
| Escribir copy (hero, CTAs, FAQ, etc.) | copywriter.md |
| Construir HTML/CSS/JS de una sección | frontend-architect.md → design-system-manager.md |
| Agregar microinteracciones / animaciones | motion-designer.md |
| Optimizar SEO técnico | seo-specialist.md |
| Auditar accesibilidad | accessibility-auditor.md |
| Optimizar performance / Core Web Vitals | performance-engineer.md |
| QA final antes de entrega | quality-reviewer.md → design-critic.md |
| Revisar si el diseño es genérico/mediocre | design-critic.md |
| Actualizar HANDOFF.md | resumir docs/TASKS.md y docs/DECISIONS.md — no reescribir el detalle a mano |

## Pipeline recomendado (orden de fases del proyecto completo)

```
1. Discovery       → market-analyst, brand-guardian
2. Estrategia      → creative-director, conversion-optimizer
3. Referencia      → figma-canva-interpreter
4. Sistema         → design-system-manager
5. Diseño UX/UI    → ux-ui-designer, copywriter, visual-storytelling
6. Construcción    → frontend-architect, motion-designer
7. Optimización    → seo-specialist, accessibility-auditor, performance-engineer
8. Revisión final  → quality-reviewer, design-critic
```

No saltear fases. Si una fase posterior detecta un problema de una fase anterior (ej: performance-engineer detecta que design-system-manager definió una fuente pesada), registrar el hallazgo en docs/DECISIONS.md y volver a la fase correspondiente — no parchear localmente sin registrar.

## Reglas de prioridad ante conflictos entre skills
UX > Conversión > Accesibilidad > SEO > Estética.
