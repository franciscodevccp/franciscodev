/**
 * Datos de contacto y armado de enlaces. Están en un solo lugar para que el
 * teléfono y el correo no queden repetidos por los componentes.
 */
export const TELEFONO_WHATSAPP = "56985541349";
export const TELEFONO_VISIBLE = "+56 9 8554 1349";
export const CORREO = "franciscosaldivia87@gmail.com";
export const URL_SITIO = "https://franciscodev.cl";

/** Enlace wa.me con el mensaje prellenado. */
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

/** Enlace mailto con asunto y cuerpo. */
export function enlaceCorreo(asunto: string, cuerpo: string): string {
  return `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}
