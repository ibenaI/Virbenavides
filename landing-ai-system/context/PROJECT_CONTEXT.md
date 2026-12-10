# PROJECT_CONTEXT.md

## Cliente
Vir Benavides (@virbenavides_), emprendimiento familiar de velas y aromas artesanales en Olivos, Buenos Aires.

## Industria
Velas de soja y aromas para el hogar (home fragrance artesanal premium). Productos: velas de soja, home sprays, difusores, aromatizantes de auto y servicio de refill (incluye velas en recipientes propios de la clienta).

## Tipo de proyecto
Landing de una sola página con secciones ancladas y carrito de consulta que arma un pedido y lo envía por WhatsApp (sin pasarela de pago).

Orden de secciones:
1. Inicio
2. Productos (con botón "Agregar a la consulta")
3. Refill (refill de velas y home sprays + "Traé tu recipiente")
4. Fragancias (blends y notas de cada aroma)
5. Empresas (regalos corporativos e inmobiliarias) — **pendiente de confirmar si va como sección propia o como bloque dentro de Contacto**
6. Contacto (WhatsApp, Instagram, retiro en Olivos)

## Objetivo principal
Que la visitante arme su consulta eligiendo productos y aromas y la envíe por WhatsApp a Vir en un solo mensaje, ya ordenado, para recibir cotización y coordinar el retiro.

## Público objetivo
- Demografía: mujer joven o adulta, profesional, prolija y detallista, de zona norte de GBA (Olivos y alrededores, por el retiro presencial). Secundario: empresas (regalos para empleados) e inmobiliarias (regalo de bienvenida al nuevo hogar).
- **Actualización 2026-12-10 (dato del cliente):** la mayoría de quienes van a entrar al sitio son personas mayores. La experiencia debe ser lo más clara, guiada y didáctica posible: texto grande, botones con texto (no solo íconos), cada paso explicado y feedback visible después de cada acción. Ver docs/DECISIONS.md (2026-12-10).
- Contexto de uso: mayormente celular, llegando desde Instagram (enlace de la bio, stories y posteos), en momentos de pausa. Muchas visitas se abren dentro del navegador interno de Instagram.
- Nivel de conocimiento del producto: tibio. Conoce la marca por Instagram o por recomendación; puede no conocer el refill ni la opción de traer su propio recipiente.
- Estado emocional al llegar: tibio a caliente. Viene inspirada por una foto o una fecha especial (regalo) y busca confirmar aromas, formatos y cómo pedir.

## Dispositivo prioritario
Mobile first. Justificación: la marca vive en Instagram y casi todo el tráfico va a llegar desde la app (bio, stories, enlaces de WhatsApp). No hay datos de Analytics todavía: validar con la analítica de clics una vez publicado el sitio.

## Estado actual del proyecto
- [x] Discovery (identidad, audiencia, voz y sistema visual definidos en el Visual Brain)
- [ ] Diseño
- [ ] Desarrollo
- [ ] Optimización
- [ ] QA
- [ ] Producción

## URLs relevantes
- Sitio actual (si existe): no existe. Presencia actual: https://www.instagram.com/virbenavides_/
- Competencia directa: pendiente
- Referencias de diseño: Visual Brain de Vir Benavides (paleta, tipografía, dirección de imagen, voz). Ver DESIGN_REFERENCE.md.

## Restricciones
- **Técnicas:**
  - HTML, CSS y JavaScript puro, sin frameworks ni dependencias de Lovable.
  - Sitio estático (hosting gratuito tipo Netlify, Cloudflare Pages o GitHub Pages). Sin base de datos ni servidor.
  - Carrito guardado en `localStorage` del navegador; el mensaje de WhatsApp se arma con `https://wa.me/NUMERO?text=` + `encodeURIComponent()`.
  - El carrito no viaja entre navegadores: si la visitante lo arma dentro del navegador de Instagram y después abre el sitio en Safari o Chrome, no lo va a ver. Conviene que el botón de enviar esté siempre visible para que la consulta salga en la misma visita.
  - Analítica de clics liviana (Plausible, Umami o GA4) en los botones de WhatsApp. Si se usa GA4, evaluar aviso de cookies; Plausible y Umami no usan cookies.
  - Accesibilidad WCAG AA y Core Web Vitals en verde en celular.
- **Comerciales y operativas:**
  - Sin envíos (producto frágil): solo retiro en Olivos.
  - Sin precios publicados: fluctúan y se informan por consulta.
  - No se publica la dirección exacta ni un mapa; el retiro se coordina por WhatsApp.
- **De tiempo:** pendiente
- **De presupuesto:** pendiente
- **Legales:** no hacer afirmaciones de salud sobre la soja ni sobre los aromas (solo diferencias comprobables). Fotos y mensajes de clientas solo con permiso.

## Alcance

### Incluido
- Landing de una página con las secciones listadas arriba.
- Carrito de consulta: agregar, cambiar cantidad, quitar, vaciar, contador visible y envío por WhatsApp con mensaje armado (sin precios ni total).
- Sección de refill y "Traé tu recipiente" con su propio CTA de consulta.
- Sección o bloque para empresas e inmobiliarias con el WhatsApp de empresas (mensaje: "Hola Vir, quiero consultar por regalos para mi empresa.").
- Analítica de clics en los botones de WhatsApp (qué productos se consultan, separando general, refill y empresas).
- SEO on-page básico: títulos, metadescripción, Open Graph, datos estructurados de negocio local (Store) y texto alternativo en todas las fotos.

### No incluido
- Pasarela de pago o cobro online.
- Envíos o cálculo de envío.
- Precios publicados.
- Panel de administración y base de datos (los productos se editan en el código o en un archivo JSON).
- Fichas individuales por producto (es una sola página).
- Dirección exacta y mapa.
- Blog.
- Fotos de stock o generadas desde cero con IA.

## Fecha de entrega
Pendiente. Nota: hoy (9 de diciembre de 2026) es temporada alta de regalos de fin de año y regalos para empresas, que es el tema principal hasta mediados de diciembre según el mapa del año de la marca.