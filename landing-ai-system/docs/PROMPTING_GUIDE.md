# PROMPTING_GUIDE.md

> Cómo escribir prompts para que Claude Code, Codex, o cualquier otro agente
> sigan el protocolo completo del sistema (AGENTS.md + skills/ROUTER.md) sin
> saltearse pasos. Guardar en docs/ o en la raíz del proyecto.

---

## Principio general

El prompt no debe pedir "hacé X". Debe forzar el protocolo explícitamente.
Aunque AGENTS.md se lea al inicio de la sesión, en conversaciones largas
el agente puede perder adherencia al protocolo — reforzarlo en cada prompt
de trabajo es barato y evita que se salte pasos.

---

## Plantilla base

Pegar al inicio de cualquier prompt que le pidas al agente:

```
Antes de responder:
1. Abrí skills/ROUTER.md y determiná qué skill(s) aplican a esta tarea.
2. Leé COMPLETOS esos archivos de skills/, en el orden indicado.
3. Leé el contexto que cada skill pide (context/ y docs/).
4. Si falta información crítica en /context, preguntame antes de asumir — no inventes.
5. Aplicá la prioridad UX > Conversión > Accesibilidad > SEO > Estética ante cualquier conflicto.
6. Si tu respuesta afecta SEO, accesibilidad, performance o conversión, explicá el impacto.
7. Si es código: producción-ready, HTML semántico, WCAG AA, mobile-first, sin duplicación.

Tarea: [describir acá]
```

---

## Los 5 errores más comunes al pedirle tareas al agente

1. **No mencionar skills/ROUTER.md** → el agente resuelve con su propio
   criterio en vez de usar el protocolo del proyecto.
2. **Pedir "hacé todo el proyecto" en un solo prompt** → mezcla fases del
   pipeline y se saltea el orden (ej: codea antes de tener
   docs/DESIGN_SYSTEM.md definido). Una fase por prompt/sesión.
3. **No pedir que declare qué leyó** → imposible verificar si abrió los
   archivos o improvisó. Pedíselo explícito.
4. **Reescribir contexto dentro del prompt** en vez de referenciar el
   archivo → crea una segunda fuente de verdad que se desincroniza de
   /context.
5. **No exigir el formato de "Salida esperada"** que define cada skill →
   el agente responde en prosa libre en vez del formato accionable
   (ej: severidad + fix concreto, no una lista de comentarios sueltos).

---

## Plantillas por tipo de tarea

### Iniciar un proyecto nuevo (discovery)
```
[plantilla base]
Tarea: arrancá el discovery de este proyecto.
Primero decime qué campos de context/PROJECT_CONTEXT.md, BRAND_CONTEXT.md
y BUSINESS_GOALS.md están vacíos y necesitás que complete antes de seguir.
No avances a market-analyst.md hasta tener esa información.
```

### Construir una sección nueva
```
[plantilla base]
Tarea: construí la sección [Hero / Benefits / FAQ / etc.].
Antes de codear, mostrame la especificación de ux-ui-designer.md aplicada
(jerarquía, comportamiento responsive, estados) y esperá mi aprobación
antes de pasar a frontend-architect.
```

### Traducir Figma/Canva a código
```
[plantilla base]
Tarea: interpretá [link Figma/Canva] con figma-canva-interpreter.md.
No me des código todavía — primero la especificación por sección y los
"problemas detectados en la referencia". Yo apruebo, después codeás.
```

### Escribir copy
```
[plantilla base]
Tarea: escribí el copy de [sección] con copywriter.md.
Por cada pieza de copy, indicá qué objeción o objetivo de negocio de
BUSINESS_GOALS.md resuelve.
```

### Auditoría puntual (SEO / accesibilidad / performance)
```
[plantilla base]
Tarea: auditá [SEO / accesibilidad / performance] de [sección o página completa]
con [seo-specialist.md / accessibility-auditor.md / performance-engineer.md].
Entregá cada hallazgo con: elemento afectado, criterio incumplido,
severidad, fix concreto con código.
```

### QA final antes de entrega
```
[plantilla base]
Tarea: ejecutá el pipeline completo de revisión final —
quality-reviewer.md → design-critic.md, en ese orden.
Recorré docs/QA_CHECKLIST.md ítem por ítem, no en bloque.
Entregá veredicto aprobado/no aprobado por sección, no global.
```

### Retomar el proyecto después de un tiempo / con otro agente
```
Leé HANDOFF.md y el orden de lectura que indica AGENTS.md.
Resumime en 5 líneas el estado actual del proyecto y las 3 tareas de
mayor prioridad según docs/TASKS.md. No propongas cambios todavía.
```

---

## Prompt de cierre de sesión (usar siempre al terminar de trabajar)

```
Antes de terminar: ¿actualizaste docs/DECISIONS.md si tomaste alguna
decisión importante? ¿actualizaste docs/TASKS.md? Si no, hacelo ahora
y mostrame el diff. Actualizá también el resumen de HANDOFF.md si el
estado general del proyecto cambió.
```

Sin este paso, el registro histórico queda vacío y el próximo agente
(o vos mismo en dos semanas) pierde el contexto de por qué se tomó
cada decisión — exactamente lo que docs/DECISIONS.md y HANDOFF.md
están diseñados para evitar.

---

## Regla de oro

Si un prompt tuyo se puede responder bien sin que el agente abra ningún
archivo del proyecto, ese prompt no está usando el sistema — está
compitiendo con él.
