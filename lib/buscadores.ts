/**
 * Lo que el sitio declara a buscadores, asistentes y a quien comparte el
 * enlace: la imagen de la vista previa y los datos estructurados (schema.org).
 * Solo se declara lo que la página muestra.
 */
import { TELEFONO_WHATSAPP, URL_SITIO } from "./contacto";
import type { Idioma } from "./proyectos/tipos";

/**
 * Imagen que acompaña al enlace cuando se comparte (WhatsApp, LinkedIn, etc.):
 * 1200x630, en PNG y bajo 300 KB, que es lo que WhatsApp muestra sin fallar.
 * Repite el titular de la portada, así que hay que rehacerla si el titular cambia.
 */
export const IMAGEN_COMPARTIR: Record<Idioma, { url: string; width: number; height: number; type: string; alt: string }> = {
  es: {
    url: "/compartir/franciscodev-es.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Francisco Dev: del caos manual al control digital. Sobre una mesa, una nota, una planilla, un mensaje sin responder, un comprobante y una agenda con doble reserva.",
  },
  en: {
    url: "/compartir/franciscodev-en.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Francisco Dev: from manual chaos to digital control. On a desk, a sticky note, a spreadsheet, an unanswered message, a receipt, and a planner with a double booking.",
  },
};

const NEGOCIO = {
  es: {
    url: URL_SITIO,
    descripcion:
      "Desarrollo de software a medida para negocios: tiendas en línea, sistemas de reservas y paneles de administración.",
    zonas: ["Chile", "América Latina"],
    servicios: [
      "Tiendas en línea",
      "Sistemas de reservas",
      "Paneles de administración",
      "Aplicaciones web y móviles",
      "Software a medida",
    ],
  },
  en: {
    url: `${URL_SITIO}/en`,
    descripcion: "Custom software development for businesses: online stores, booking systems, and admin panels.",
    zonas: ["United States", "Latin America"],
    servicios: ["Online stores", "Booking systems", "Admin panels", "Web and mobile apps", "Custom software"],
  },
} satisfies Record<Idioma, unknown>;

/** El negocio, en el idioma de la página. Va como JSON-LD en el <head>. */
export function datosNegocio(idioma: Idioma) {
  const negocio = NEGOCIO[idioma];

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    // El mismo identificador en los dos idiomas: es un solo negocio
    "@id": `${URL_SITIO}/#negocio`,
    name: "Francisco Dev",
    description: negocio.descripcion,
    url: negocio.url,
    image: `${URL_SITIO}${IMAGEN_COMPARTIR[idioma].url}`,
    logo: `${URL_SITIO}/icon.png`,
    telephone: `+${TELEFONO_WHATSAPP}`,
    address: { "@type": "PostalAddress", addressCountry: "CL" },
    areaServed: negocio.zonas,
    serviceType: negocio.servicios,
    knowsLanguage: ["es", "en"],
  };
}
