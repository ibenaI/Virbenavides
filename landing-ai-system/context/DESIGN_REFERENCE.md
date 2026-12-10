# DESIGN_REFERENCE.md

## Regla principal
No copiar píxel por píxel. Interpretar la intención visual de la referencia y convertirla en una experiencia responsive, accesible y performante. Ver skills/figma-canva-interpreter.md.

La referencia de este proyecto es el **Visual Brain de Vir Benavides** (sistema de marca pensado para Instagram). Se toman sus colores, fuentes, tono y dirección de imagen; las medidas pensadas para slides de 1080 px se traducen a escala web.

## Link Figma
No hay.

## Link Canva
No hay (las piezas de Instagram se arman en Canva, pero no hay diseño del sitio).

## Screenshots disponibles
Ninguno del sitio. Referencia secundaria: feed de https://www.instagram.com/virbenavides_/

## Secciones de referencia
El Visual Brain no tiene secciones web. Correspondencia con piezas de Instagram que sirven de guía:

| Sección del sitio | Pieza de referencia en el Visual Brain |
| --- | --- |
| Inicio | Portada de carrusel con foto: producto arriba, titular abajo sobre degradado cacao |
| Productos | Posteo de producto: foto sola 3:4, sin texto encima; texto debajo |
| Refill | Pilar Refill: toma del envase vacío junto al rellenado; antes y después de un recipiente propio |
| Fragancias | Destacado "Aromas": un blend por tarjeta, con foto y notas |
| Empresas | Story de empresas: fondo rosa, titular Playfair cacao, producto recortado, botón cacao |
| Contacto | Slide de CTA: fondo rosa, "V" del logo o producto recortado, titular y botón cacao |

## Qué debe respetarse
- Paleta y combinaciones de contraste aprobadas (ver Tokens).
- Playfair Display para titulares y Quicksand para todo lo demás. Sin tercera familia.
- La "V" del logo siempre desde el archivo original, nunca reescrita con una fuente.
- Titulares en tipo oración; mayúsculas espaciadas solo en etiquetas.
- Quicksand nunca en light (300): siempre 500 o 600.
- Mucho aire, composición centrada y calma visual.
- Fotos reales sin texto encima (salvo el inicio, con degradado cacao).
- Ritmo de fondos: crema como base, cacao como momento de pico, rosa para el cierre con CTA.
- Voz y CTA aprobados (ver BRAND_CONTEXT.md).

## Qué puede reinterpretarse
- Tamaños tipográficos: escala fluida para web en lugar de los px de los slides.
- Márgenes de 120 px de los slides: pasan a padding lateral responsive.
- El centrado absoluto: en grillas de productos y en textos largos se puede alinear a la izquierda para mejorar la lectura.
- Formato 4:5 y 9:16 de Instagram: en web, fotos de producto 3:4 y foto de inicio adaptada a celular y compu.
- Límites de palabras por slide: se mantienen como espíritu (bloques breves), no como regla exacta.
- Handle @virbenavides_: no hace falta en cada sección; va en el pie y en Contacto.

## Qué NO debe copiarse
- Fotos de stock o generadas desde cero con IA.
- Fotos de clientas sin permiso.
- Íconos o recursos de terceros sin licencia libre.
- Recursos de la plantilla de autopartes (colores, fuentes Sora y Manrope, banners de oferta, filtros de precio).

## Notas de responsive
- Mobile first: diseñar a 360–390 px de ancho y ampliar.
- Botón del carrito siempre visible en celular (flotante o fijo en el encabezado) con contador.
- Botones y controles de cantidad de al menos 44 × 44 px.
- Grilla de productos: 1 o 2 columnas en celular, 3 en tablet, 4 en compu.
- Panel del carrito a pantalla completa en celular y lateral en compu, con espacio para la barra inferior del navegador (`env(safe-area-inset-bottom)`).
- Foto del inicio: en celular, producto en la parte superior y titular abajo sobre el degradado, igual que la portada de carrusel.

## Tokens detectados

### Color
| Token | Hex | Uso |
| --- | --- | --- |
| `--crema` | #F7F1EC | Fondo base. Texto sobre cacao y sobre el degradado. |
| `--rosa` | #E4D3D3 | Fondo de CTA, Empresas y Contacto. Nunca como texto sobre foto ni sobre fondos claros. |
| `--cacao` | #3B2A26 | Texto de lectura sobre fondos claros. Fondo de pico. Botones. Degradado sobre foto (70 % → 0 %). |
| `--malva` | #6F5650 | Titulares sobre crema o rosa, etiquetas sobre fondo liso. |
| `--malva-logo` | #876861 | Solo el logo. Nunca texto. |
| `--oro` | #C9A77C | Línea separadora y titulares sobre cacao. Nunca texto sobre fondos claros. |

Contrastes aprobados (del Visual Brain):
| Combinación | Contraste | Uso |
| --- | --- | --- |
| Cacao sobre crema | 12.1:1 | Todo |
| Cacao sobre rosa | 9.4:1 | Todo |
| Crema sobre cacao | 12.1:1 | Todo |
| Malva sobre crema | 6:1 | Todo |
| Malva sobre rosa | 4.7:1 | Todo |
| Oro sobre cacao | 6:1 | Titulares y etiquetas |
| Rosa sobre cacao | 9.4:1 | Texto secundario sobre cacao |
| Crema sobre degradado cacao al 70 % | 4.7:1 (peor caso) | Titulares y etiquetas sobre foto |
| Malva logo sobre crema / rosa | 4.5 / 3.5:1 | No usar para texto |
| Oro sobre crema | 2:1 | No usar para texto |

### Tipografía
| Rol | Fuente | Peso | Mayúsculas |
| --- | --- | --- | --- |
| Titulares (h1–h3) | Playfair Display | 500 | Tipo oración |
| Texto, botones, navegación | Quicksand | 500 | Tipo oración |
| Etiquetas y botones destacados | Quicksand | 600 | Etiquetas en MAYÚSCULAS espaciadas |

- Interlineado: 1.1–1.2 en titulares, 1.4–1.5 (o más) en texto.
- Proporción de jerarquía de los slides (portada 88–96, titular 64–72, subtítulo 44–48, texto 36–40, etiqueta 28–30) como guía de escala relativa; en web el texto de lectura no baja de 16 px.

### Elementos de identidad
- Línea dorada: oro #C9A77C, 3–4 px de grosor, unos 80 px de ancho, centrada entre titular y texto.
- "V" del logo: chica, en malva logo #876861, encima del titular en bloques de CTA.
- Botón: fondo cacao, texto crema, Quicksand 600.
- Etiqueta de sección: Quicksand 600 en mayúsculas espaciadas; malva sobre fondo liso, crema sobre foto.

### Espaciado
Pendiente de definir la escala web. Del Visual Brain se mantiene la intención: márgenes amplios, texto con ancho máximo del 75 % del contenedor y el texto ocupando menos de la mitad del alto de cada bloque.

## Jerarquía visual
1. Foto del producto (protagonista).
2. Titular en Playfair.
3. CTA (botón cacao / "Agregar a la consulta").
4. Texto de apoyo en Quicksand.
5. Etiquetas, línea dorada y handle como detalle.

El oro y el rosa nunca compiten con el producto: son acentos.

## Ritmo visual
Como el carrusel de la marca, una ola:
- Inicio: foto fuerte con degradado cacao y titular en crema.
- Productos, Refill y Fragancias: fondos crema, tranquilos, con mucho aire y fotos protagonistas.
- Un bloque en cacao como pico (por ejemplo, el diferencial del refill o la frase de clientas "Hacé tu magia").
- Empresas y Contacto: rosa como cierre cálido, con el botón cacao.
- Densidad baja: un concepto por bloque y como mucho tres niveles de texto.

## Problemas detectados en la referencia
- Los hex del logo se sacaron de una captura y están pendientes de confirmar con el archivo original.
- Malva logo (#876861) no alcanza contraste suficiente para texto (3.5:1 sobre rosa): solo para el logo.
- Oro sobre crema da 2:1: no sirve para texto ni para íconos que transmitan información.
- Rosa como color de texto solo funciona sobre cacao.
- Las medidas tipográficas están pensadas para slides de 1080 px vistos a unos 390 px; en web hay que recalcularlas, no copiarlas.
- Quicksand tiene trazos finos: en textos largos y tamaños chicos, usar 500 como mínimo y revisar la legibilidad en pantallas de baja densidad.
- Performance: cargar solo los pesos que se usan (Playfair 500; Quicksand 500 y 600), preferentemente alojados en el propio sitio en formato WOFF2 con `font-display: swap`.