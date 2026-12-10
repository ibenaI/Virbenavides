/* ==========================================================================
   Analítica de clics. Punto único para conectar Plausible o Umami.

   Eventos que se envían hoy:
   - consulta_enviada   { lineas, productos, detalle }  botón "Enviar consulta" del carrito
   - whatsapp_refill    {}                              CTA de Refill
   - whatsapp_empresas  {}                              CTA de Empresas
   - whatsapp_general   {}                              CTA de Contacto
   - producto_agregado  { id, aroma }                   "Agregar a la consulta"
   ========================================================================== */

/**
 * @param {string} name  Nombre del evento.
 * @param {Record<string, string|number>} [data]  Propiedades planas (sin objetos anidados).
 */
export function trackEvent(name, data = {}) {
  // TODO: conectar la herramienta elegida. Por ejemplo:
  // Plausible: window.plausible?.(name, { props: data });
  // Umami:     window.umami?.track(name, data);
}
