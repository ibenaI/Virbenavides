/* ==========================================================================
   Configuración del sitio: número de WhatsApp y mensajes predefinidos.
   Es el único lugar donde vive el número.
   ========================================================================== */

// Formato internacional sin "+", espacios ni guiones: 54 9 11 6224-4052
export const WHATSAPP_NUMBER = '5491162244052';

// Mensajes de los botones de WhatsApp que no pasan por el carrito (data-wa="…")
export const WHATSAPP_MESSAGES = {
  general: 'Hola Vir, tengo una consulta.',
  refill: 'Hola Vir, quiero consultar por el refill / por convertir un recipiente en vela.',
  empresas: 'Hola Vir, quiero consultar por regalos para mi empresa.',
};

// Encabezado del mensaje que arma el carrito
export const CART_MESSAGE_INTRO = 'Hola Vir, quiero consultar por estos productos:';

export const CART_STORAGE_KEY = 'vb-consulta';
export const CART_MAX_QTY = 99;
export const CART_NOTE_MAX = 500;

/** Arma el enlace de WhatsApp con el texto codificado. */
export function whatsappLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
