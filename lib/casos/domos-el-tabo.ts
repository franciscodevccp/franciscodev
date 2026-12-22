/**
 * Caso de estudio de Domos El Tabo, en español y en inglés.
 *
 * El contenido es el del caso publicado en inglés en octubre de 2026; la
 * versión en español es su traducción. Lo que se afirma del sistema coincide
 * con la ficha del proyecto (`lib/proyectos/datos.ts`).
 *
 * Pendiente: el testimonio del cliente y las capturas del panel y del
 * asistente. Se agregan cuando lleguen la cita real y las imágenes, con los
 * datos de los huéspedes difuminados.
 */
import type { Metadata } from "next";
import { PROYECTOS_PRINCIPALES } from "@/lib/proyectos/datos";
import type { Idioma, Proyecto } from "@/lib/proyectos/tipos";
import type { TextosCaso } from "./tipos";

/** La ficha del proyecto: de ahí salen el estado, las capturas y las rutas del caso. */
export const PROYECTO_DOMOS = PROYECTOS_PRINCIPALES.find((p) => p.slug === "domos-el-tabo") as Proyecto;

/** Dirección del caso en cada idioma. */
export const RUTAS_CASO_DOMOS: Record<Idioma, string> = {
  es: PROYECTO_DOMOS.caso!.es!.href,
  en: PROYECTO_DOMOS.caso!.en!.href,
};

const INSTAGRAM = "https://www.instagram.com/domoseltabo/";

// Imagen que acompaña al enlace cuando se comparte: 1200x630, en PNG y bajo
// 300 KB (ver lib/buscadores.ts). Es la página de reservas del cliente.
const IMAGEN_COMPARTIR = {
  url: "/compartir/caso-domos-el-tabo.png",
  width: 1200,
  height: 630,
  type: "image/png",
};

export const CASO_DOMOS: Record<Idioma, TextosCaso> = {
  es: {
    titulo: { cliente: "Domos El Tabo:", logro: "reservas en piloto automático" },
    entrada:
      "Cómo un negocio de glamping con 206 mil seguidores en Instagram pasó de gestionar cada reserva por chat a que sus huéspedes reserven, paguen y resuelvan sus dudas por su cuenta, a cualquier hora.",
    datos: {
      cliente: { etiqueta: "Cliente", valor: "Domos El Tabo, glamping en domos en la costa central de Chile" },
      audiencia: {
        etiqueta: "Audiencia",
        cuenta: "@domoseltabo",
        href: INSTAGRAM,
        valor: "206 mil seguidores en Instagram",
      },
      alcance: {
        etiqueta: "Alcance",
        valor: "Motor de reservas con pago en línea, panel de administración y asistente de WhatsApp con IA",
      },
      modalidad: { etiqueta: "Modalidad", valor: "100 % remoto" },
    },
    problema: {
      titulo: "El problema",
      mano: "206 mil seguidores son un gran problema para tener, hasta que cada reserva vive dentro de un chat.",
      entrada:
        "Antes del sistema, la operación funcionaba como en la mayoría de los alojamientos a los que les va bien:",
      puntos: [
        "Consultas de disponibilidad a toda hora por Instagram y WhatsApp, también de noche y los fines de semana, justo cuando la gente planea sus viajes.",
        "Un calendario llevado a mano, con riesgo de dobles reservas cada fin de semana de alta demanda.",
        "Pagos confirmados a mano, uno por uno.",
        "Horas al día respondiendo las mismas preguntas: fechas, precios y qué incluye.",
      ],
      cierre: "El negocio no estaba fallando: crecía más rápido de lo que una persona alcanza a responder.",
    },
    solucion: {
      titulo: "La solución",
      entrada: "Tres piezas hechas para funcionar como una sola.",
      piezas: [
        {
          nombre: "Motor de reservas directas",
          descripcion:
            "El huésped elige sus fechas, ve la disponibilidad y los precios reales, y paga en línea por su cuenta. Sin idas y vueltas, sin intermediarios y sin comisiones a plataformas de terceros.",
        },
        {
          nombre: "Panel de administración",
          descripcion:
            "Un solo calendario, siempre al día. Pagos, historial de huéspedes y reservas en un mismo lugar, sin dobles reservas. Los dueños manejan todo desde el celular.",
        },
        {
          nombre: "Asistente de WhatsApp con IA",
          descripcion:
            "Responde al instante disponibilidad, precios y preguntas frecuentes, a cualquier hora y en el canal que los huéspedes ya usan. Cuando hace falta, deriva la conversación a una persona.",
        },
      ],
    },
    construccion: {
      titulo: "Cómo se construyó",
      entrada: "Con el mismo proceso que sigo en cada proyecto.",
      etapas: [
        "Sirvió para entender en qué se iban realmente las horas.",
        "El cliente vio el diseño del sistema antes de pagar un peso.",
        "Con avances por escrito cada semana, sin desaparecer por semanas.",
        "Capacitación, videos explicativos y un período de garantía.",
      ],
    },
    resultados: {
      titulo: "Resultados",
      entrada: "Lo que cambió para el negocio.",
      filas: [
        { resultado: "Los huéspedes reservan y pagan en línea por su cuenta", detalle: "Sin llamadas ni planillas." },
        { resultado: "Cero dobles reservas", detalle: "Un solo calendario, siempre sincronizado." },
        {
          resultado: "Respuestas al instante, a cualquier hora",
          detalle: "El asistente con IA absorbe las preguntas repetidas y el equipo se dedica a los huéspedes.",
        },
        {
          resultado: "Reservas directas, sin comisiones",
          detalle: "El negocio se queda con lo que cobrarían las plataformas.",
        },
      ],
    },
    masProyectos: "Ver más proyectos",
    cierre: {
      titulo: "¿Quieres esto para tu negocio?",
      texto:
        "El mismo proceso, aplicado a tu operación: diagnóstico y maqueta sin costo, y el presupuesto antes de decidir. Ves todo antes de comprometer un peso.",
    },
    whatsapp:
      "Hola Francisco, leí el caso de Domos El Tabo y me gustaría agendar una asesoría gratuita para mi negocio.",
    meta: {
      titulo: "Caso de estudio: Domos El Tabo | Francisco Dev",
      descripcion:
        "Cómo un negocio de glamping con 206 mil seguidores en Instagram pasó de gestionar cada reserva por chat a que sus huéspedes reserven y paguen por su cuenta.",
      tituloCompartir: "Domos El Tabo: reservas en piloto automático",
      descripcionCompartir:
        "Motor de reservas con pago en línea, panel de administración y asistente de WhatsApp con IA para un negocio de glamping con 206 mil seguidores.",
    },
  },

  en: {
    titulo: { cliente: "Domos El Tabo:", logro: "bookings on autopilot" },
    entrada:
      "How a glamping business with 206K Instagram followers went from managing every booking by chat to guests booking, paying, and getting answers on their own, 24/7.",
    datos: {
      cliente: { etiqueta: "Client", valor: "Domos El Tabo, glamping domes on the Chilean coast" },
      audiencia: {
        etiqueta: "Audience",
        cuenta: "@domoseltabo",
        href: INSTAGRAM,
        valor: "206K followers on Instagram",
      },
      alcance: {
        etiqueta: "Scope",
        valor: "Direct booking engine with online payments, admin panel, and AI WhatsApp assistant",
      },
      modalidad: { etiqueta: "Collaboration", valor: "100% remote" },
    },
    problema: {
      titulo: "The challenge",
      mano: "206K followers is a great problem to have, until every booking lives inside a chat thread.",
      entrada: "Before the system, the operation ran the way most successful lodging businesses do:",
      puntos: [
        "Availability questions arriving at all hours through Instagram and WhatsApp, including nights and weekends, exactly when people plan their trips.",
        "A calendar kept by hand, with the risk of double bookings every busy weekend.",
        "Payments confirmed manually, one by one.",
        "Hours every day spent answering the same questions: dates, prices, what's included.",
      ],
      cierre: "The business wasn't broken. It was growing faster than a human inbox can handle.",
    },
    solucion: {
      titulo: "The solution",
      entrada: "Three pieces, built to work as one.",
      piezas: [
        {
          nombre: "Direct booking engine",
          descripcion:
            "Guests pick their dates, see real availability and prices, and pay online on their own. No back-and-forth, no middlemen, no commissions to third-party platforms.",
        },
        {
          nombre: "Admin panel",
          descripcion:
            "One calendar, always up to date. Payments, guest history, and bookings in a single place, with zero double bookings. The owners run everything from their phones.",
        },
        {
          nombre: "AI WhatsApp assistant",
          descripcion:
            "Answers availability, prices, and frequently asked questions instantly, 24/7, in the channel guests already use. It hands the conversation to a person when it matters.",
        },
      ],
    },
    construccion: {
      titulo: "How it was built",
      entrada: "With the same process I follow on every project.",
      etapas: [
        "Understanding where the hours were actually going.",
        "The client saw the system's design before paying a dime.",
        "Written updates every week. No disappearing for weeks.",
        "Training, how-to videos, and a warranty period.",
      ],
    },
    resultados: {
      titulo: "Results",
      entrada: "What changed for the business.",
      filas: [
        { resultado: "Guests book and pay online on their own", detalle: "No phone calls, no spreadsheets." },
        { resultado: "Zero double bookings", detalle: "One calendar, always in sync." },
        {
          resultado: "Instant answers, 24/7",
          detalle: "The AI assistant absorbs the repetitive questions, and the team focuses on the guests.",
        },
        {
          resultado: "Direct bookings, no commissions",
          detalle: "The business keeps what platforms would take.",
        },
      ],
    },
    masProyectos: "See more projects",
    cierre: {
      titulo: "Want this for your business?",
      texto:
        "Same process, your operation: a free assessment, a free visual mockup, and a fixed quote. You see everything before committing a single dollar.",
    },
    whatsapp: "Hi Francisco, I read the Domos El Tabo case study and I'd like a free assessment for my business.",
    meta: {
      titulo: "Case study: Domos El Tabo | Francisco Dev",
      descripcion:
        "How a glamping business with 206K Instagram followers went from managing every booking by chat to guests booking, paying, and getting answers on their own, 24/7.",
      tituloCompartir: "Domos El Tabo: bookings on autopilot",
      descripcionCompartir:
        "Direct booking engine, admin panel, and an AI WhatsApp assistant for a glamping business with 206K Instagram followers.",
    },
  },
};

/** Título, descripción y datos para compartir de la página del caso en un idioma. */
export function metadatosCasoDomos(idioma: Idioma): Metadata {
  const { meta } = CASO_DOMOS[idioma];
  const imagen = { ...IMAGEN_COMPARTIR, alt: PROYECTO_DOMOS.capturas!.alt[idioma] };

  return {
    title: meta.titulo,
    description: meta.descripcion,
    alternates: {
      canonical: RUTAS_CASO_DOMOS[idioma],
      languages: {
        "es-419": RUTAS_CASO_DOMOS.es,
        en: RUTAS_CASO_DOMOS.en,
        "x-default": RUTAS_CASO_DOMOS.es,
      },
    },
    openGraph: {
      title: meta.tituloCompartir,
      description: meta.descripcionCompartir,
      url: RUTAS_CASO_DOMOS[idioma],
      siteName: "Francisco Dev",
      type: "article",
      locale: idioma === "es" ? "es_CL" : "en_US",
      alternateLocale: [idioma === "es" ? "en_US" : "es_CL"],
      images: [imagen],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.tituloCompartir,
      description: meta.descripcionCompartir,
      images: [{ url: imagen.url, alt: imagen.alt }],
    },
  };
}
