# DESIGN_SYSTEM.md

> Fuente única de verdad visual. Implementado en `site/css/tokens.css`: si cambia un valor, se cambia en los dos lugares en el mismo commit. Ningún componente usa valores sueltos.

## Colores

### Paleta de marca (Visual Brain)
```css
--color-crema: #f7f1ec;       /* fondo base */
--color-rosa: #e4d3d3;        /* fondo de Empresas y bloques de CTA */
--color-cacao: #3b2a26;       /* texto de lectura, pico oscuro, botones */
--color-malva: #6f5650;       /* titulares y etiquetas sobre crema o rosa */
--color-malva-logo: #876861;  /* SOLO logo (confirmado con el PNG original, color medio #876861) */
--color-oro: #c9a77c;         /* línea dorada y titulares sobre cacao */
```

### Roles semánticos
| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | crema | Fondo de página |
| `--color-text` | cacao | Texto de lectura sobre crema y rosa |
| `--color-heading` | malva | Titulares sobre crema y rosa |
| `--color-label` | malva | Etiquetas de sección |
| `--color-border` | malva | Bordes de campos (6:1, cumple 1.4.11) |
| `--color-divider` | malva al 20 % | Separadores decorativos, nunca información |
| `--color-focus` | cacao | Contorno de foco sobre claros |
| `--color-dark-bg` | cacao | Sección Refill y pie |
| `--color-dark-text` | crema | Texto sobre cacao |
| `--color-dark-text-muted` | rosa | Texto secundario sobre cacao |
| `--color-dark-heading` | oro | Titulares y etiquetas sobre cacao |
| `--color-dark-focus` | crema | Contorno de foco sobre cacao |
| `--color-btn-bg` / `--color-btn-text` | cacao / crema | Botón principal |
| `--color-btn-inverse-bg` / `-text` | crema / cacao | Botón sobre cacao o foto |
| `--gradient-hero` | cacao 70 % hasta el 62 % del alto, luego → 0 % | Degradado sobre la foto del inicio; el tramo al 70 % cubre todo el texto |
| `--color-backdrop` | cacao al 55 % | Fondo detrás del panel del carrito |

Las secciones oscuras (`.section--cacao`) redefinen `--color-heading`, `--color-label` y `--color-focus` localmente; los componentes no necesitan variantes de color.

### Contrastes aprobados
| Combinación | Contraste | Uso |
|---|---|---|
| Cacao sobre crema | 12.1:1 | Todo |
| Cacao sobre rosa | 9.4:1 | Todo |
| Crema sobre cacao | 12.1:1 | Todo |
| Malva sobre crema | 6:1 | Todo |
| Malva sobre rosa | 4.7:1 | Todo |
| Oro sobre cacao | 6:1 | Titulares y etiquetas |
| Rosa sobre cacao | 9.4:1 | Texto secundario |
| Crema sobre degradado cacao 70 % | 4.7:1 (peor caso) | Titulares y etiquetas sobre foto |

Prohibido para texto: malva logo (3.5–4.5:1), oro sobre claros (2:1), rosa sobre claros.

### Estados de error
No hay rojo en la paleta. Los errores de campo se muestran en cacao, con texto explícito y `aria-describedby`; nunca solo con color.

## Tipografías
```css
--font-heading: "Playfair Display", Georgia, serif;   /* 500 */
--font-body: "Quicksand", "Segoe UI", system-ui, sans-serif; /* 500 y 600 */
```
- Alojadas en `site/assets/fonts/`, WOFF2, subconjunto latin, `font-display: swap`.
- Quicksand es variable: un archivo cubre 500–600. Nunca 300.
- Se precarga solo Playfair (titular del inicio, LCP).

## Escala tipográfica (fluida entre 360 y 1280 px)
Público mayormente adulto mayor (ver DECISIONS.md 2026-12-10): el texto de lectura no baja de 18 px.
Mobile: ratio 1.2 desde 18 px. Desktop: ratio 1.25 desde 19 px.

| Token | Mobile | Desktop | Uso |
|---|---|---|---|
| --text-sm | 15 px | 15 px | Solo etiquetas en mayúsculas y texto legal del pie |
| --text-base | 18 px | 19 px | Texto, botones, campos, ayudas |
| --text-lg | 21.6 px | 23.8 px | h3, títulos de tarjeta, bajada del inicio |
| --text-xl | 25.9 px | 29.7 px | Destacados (cita, título del panel) |
| --text-2xl | 31.1 px | 37.1 px | h2 |
| --text-3xl | 37.3 px | 46.4 px | h1 |

Interlineado: `--leading-tight` 1.15 (titulares), `--leading-body` 1.6 (texto). Etiquetas: `--tracking-label` 0.14em.

## Espaciado
```css
--space-1: 4px
--space-2: 8px
--space-3: 16px
--space-4: 24px
--space-5: 32px
--space-6: 48px
--space-7: 64px
--space-8: 96px
--gutter: 20 → 40 px (fluido, padding lateral)
--space-section: 64 → 96 px (fluido, aire entre secciones)
```

## Layout
```css
--container-max: 72rem;  /* 1152 px */
--measure: 34rem;        /* ~65 caracteres por línea */
--header-h: 4.5rem;      /* 72 px */
--tap-min: 48px;         /* área táctil mínima (WCAG pide 44: margen para manos menos precisas) */
--tap-comfort: 56px;     /* botones principales */
```

## Border radius
```css
--radius-sm: 4px;    /* skip link, detalles */
--radius-md: 8px;    /* fotos y tarjetas */
--radius-lg: 16px;   /* bloques de CTA */
--radius-full: 999px;/* botones, contador, línea dorada */
```

## Sombras
Solo en elementos que flotan sobre el contenido.
```css
--shadow-float: 0 4px 16px rgb(59 42 38 / 0.24);  /* botón flotante del carrito */
--shadow-panel: -8px 0 32px rgb(59 42 38 / 0.16); /* panel lateral */
```

## Movimiento
```css
--duration-fast: 150ms;
--duration-base: 250ms;
--ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
--toast-duration: 8s;    /* aviso "Agregado"; se pausa con foco o puntero */
```

Microinteracciones (todas animan solo `transform` y `opacity`):
| Trigger | Elemento | Duración | Función |
|---|---|---|---|
| Agregar producto | Botón → "Agregado" con tilde | 2 s | Confirma la acción en el lugar donde se tocó |
| Agregar producto | Aviso "Agregado a tu consulta" entra desde abajo (celular) o arriba (compu) | 250 ms + 8 s visible | Confirma y ofrece el siguiente paso |
| Agregar producto | Contador del carrito se agranda y vuelve | 250 ms | Señala dónde quedó lo agregado |
| Abrir panel (compu) | Panel entra desde la derecha | 250 ms | Orienta: el panel sale del botón del carrito |
Con `prefers-reduced-motion: reduce` se anulan transiciones y el scroll suave.

## Grid
- Productos: 1 columna < 560 px (tarjeta horizontal: foto de 120 px + texto, formulario abajo) · 2 desde 560 · 3 desde 768 (también en compu; ver DECISIONS.md 2026-12-10).
- Fragancias: 2 columnas en celular · 4 desde 768.
- Gutter: `--gutter`. Max-width: `--container-max`.

## Breakpoints
Las media queries no aceptan variables: se escriben con estos valores, siempre `min-width`.
```css
sm: 35rem  /* 560 px */
md: 48rem  /* 768 px */
lg: 64rem  /* 1024 px */
xl: 80rem  /* 1280 px */
```

## Elementos de identidad
- **Línea dorada** (`.gold-line`): oro, 80 × 3 px, entre titular y texto.
- **"V" del logo**: `site/assets/img/logo-v.svg`, trazada del PNG original (coincidencia 99.7 % por píxel), relleno malva logo. En la página se muestra con `.brand-mark` (máscara CSS del mismo archivo): el color sale de `--color-mark` (por defecto malva logo; crema en el pie). Nunca reescrita con una fuente.
- **Botón**: cacao con texto crema, Quicksand 600, forma de píldora.
- **Etiqueta**: Quicksand 600, mayúsculas espaciadas, malva (oro sobre cacao, crema sobre foto).

## Estados interactivos
| Componente | Hover | Focus | Active / otros |
|---|---|---|---|
| `.btn--primary` | Se invierte: crema con borde y texto cacao | Contorno 2 px `--color-focus`, offset 3 px | — |
| `.btn--inverse` | Transparente con borde y texto crema | Ídem | — |
| `.btn-link` | Subrayado | Ídem | — |
| `select`, `textarea` | — | Ídem | Error: texto cacao + mensaje |
| Stepper − | — | Ídem | Deshabilitado en cantidad 1 |
| `.close-button` | Fondo rosa | Ídem | — |
| `.cart-button` | — | Anillo doble crema + cacao (se ve sobre la foto) | Contador animado al agregar |

Hover solo con `@media (hover: hover)`, para no dejar estados pegados en pantallas táctiles.

## Reglas de uso
- Ningún valor hardcodeado en componentes: siempre por token.
- Un color nuevo requiere justificación y actualización de este archivo antes de usarse.
