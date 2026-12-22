/**
 * Proyectos destacados del portafolio.
 *
 * Fuente: "Proyectos para el portafolio — franciscodev.cl" (cifras tomadas del
 * código de cada repositorio al 3 de diciembre de 2026).
 *
 * Reglas que se siguen aquí:
 * - Solo llevan enlace las direcciones comprobadas en línea (21-12-2026).
 * - Las demos para licitación no nombran a la institución.
 * - Los proyectos con estado "por confirmar" no están en este archivo: se
 *   agregan cuando se confirme si están en uso.
 */
import type { Estado, Idioma, Proyecto, Texto } from "./tipos";

/** Nombre de cada estado. `uso` distingue lo que está en manos de un cliente. */
export const ESTADOS: Record<Estado, { nombre: Texto; uso: "en-uso" | "entregado" | "muestra" }> = {
  produccion: { nombre: { es: "En producción", en: "In production" }, uso: "en-uso" },
  cliente: { nombre: { es: "Entregado a cliente", en: "Delivered to client" }, uso: "entregado" },
  "demo-licitacion": { nombre: { es: "Demo para licitación", en: "Public tender demo" }, uso: "muestra" },
  "demo-navegable": { nombre: { es: "Demo navegable", en: "Clickable demo" }, uso: "muestra" },
  academico: { nombre: { es: "Académico", en: "Academic" }, uso: "muestra" },
  personal: { nombre: { es: "Personal", en: "Personal" }, uso: "muestra" },
};

/** Texto del estado tal como se muestra: con el año si es una licitación. */
export function nombreEstado(proyecto: Proyecto, idioma: Idioma): string {
  const nombre = ESTADOS[proyecto.estado].nombre[idioma];
  return proyecto.anio ? `${nombre} ${proyecto.anio}` : nombre;
}

/** Nombre tal como se muestra en cada idioma. */
export function nombreProyecto(proyecto: Proyecto, idioma: Idioma): string {
  return idioma === "en" && proyecto.nombreEn ? proyecto.nombreEn : proyecto.nombre;
}

/** Los que se muestran en grande, con capturas reales de su página pública. */
export const PROYECTOS_PRINCIPALES: Proyecto[] = [
  {
    slug: "domos-el-tabo",
    nombre: "Domos El Tabo",
    tipo: { es: "Sistema de reservas y gestión", en: "Booking and management system" },
    rubro: { es: "Turismo, reservas", en: "Tourism, bookings" },
    estado: "produccion",
    resumen: {
      es: "Reservas y pagos en línea para domos y cabañas en El Tabo, con panel de administración y atención por WhatsApp.",
      en: "Online bookings and payments for domes and cabins in El Tabo, Chile, with an admin panel and WhatsApp support.",
    },
    puntos: [
      {
        es: "El huésped busca disponibilidad, reserva y paga en línea con Flow.",
        en: "Guests check availability, book, and pay online through Flow.",
      },
      {
        es: "Precios por temporada, feriados y promociones, con protección contra dobles reservas.",
        en: "Seasonal, holiday, and promotional pricing, with protection against double bookings.",
      },
      {
        es: "Bandeja de WhatsApp con un chatbot que responde disponibilidad y precios, y deriva a una persona.",
        en: "A WhatsApp inbox with a chatbot that answers availability and pricing questions and hands off to a person.",
      },
    ],
    tamano: {
      es: "31 modelos de datos, 44 pantallas, 54 endpoints de API",
      en: "31 data models, 44 screens, 54 API endpoints",
    },
    tecnologias: ["Next.js", "PostgreSQL", "Prisma", "Flow", "WhatsApp Cloud API", "Resend"],
    enlace: {
      url: "https://reserva.cabañaseneltabo.cl",
      texto: { es: "Ver el sitio de reservas", en: "Visit the booking site" },
    },
    caso: {
      es: { href: "/casos/domos-el-tabo", texto: "Leer el caso completo" },
      en: { href: "/en/case-study/domos-el-tabo", texto: "Read the full case study" },
    },
    capturas: {
      escritorio: { src: "/proyectos/domos-escritorio.webp", ancho: 1600, alto: 1000, reducidas: [640, 960, 1280] },
      movil: { src: "/proyectos/domos-movil.webp", ancho: 640, alto: 1280, reducidas: [160, 320] },
      alt: {
        es: "Página de reservas de Domos El Tabo: buscador de alojamiento, fechas y personas, y tabla de tarifas por período.",
        en: "Domos El Tabo booking page: a search for lodging, dates, and guests, and a table of rates by period.",
      },
    },
  },
  {
    slug: "entre-huevos-y-quesos",
    nombre: "Entre Huevos y Quesos",
    tipo: { es: "Tienda en línea", en: "Online store" },
    rubro: { es: "Alimentos, comercio electrónico", en: "Food, e-commerce" },
    estado: "produccion",
    resumen: {
      es: "Tienda en línea de productos de campo en Concepción, con pago Webpay e integración con Bsale.",
      en: "Online store for farm products in Concepción, Chile, with Webpay payments and Bsale integration.",
    },
    puntos: [
      {
        es: "Pago con Webpay Plus o transferencia, protegido contra cobros duplicados.",
        en: "Payment by Webpay Plus or bank transfer, protected against duplicate charges.",
      },
      {
        es: "Emite los documentos de venta y sincroniza el stock con Bsale.",
        en: "Issues sales documents and syncs stock with Bsale.",
      },
      {
        es: "Panel de administración con más de 15 módulos: pedidos, inventario, cupones, reseñas y analítica, entre otros.",
        en: "Admin panel with more than 15 modules, including orders, inventory, coupons, reviews, and analytics.",
      },
      {
        es: "Catálogo con 121 productos aprobados en Google Merchant Center.",
        en: "A catalog with 121 products approved in Google Merchant Center.",
      },
    ],
    tamano: {
      es: "26 tablas, 49 pantallas, 116 pruebas automatizadas",
      en: "26 tables, 49 screens, 116 automated tests",
    },
    tecnologias: ["Next.js", "PostgreSQL", "Drizzle ORM", "Webpay Plus", "Bsale", "Vitest"],
    enlace: {
      url: "https://entrehuevosyquesosccp.cl",
      texto: { es: "Ver la tienda", en: "Visit the store" },
    },
    capturas: {
      escritorio: { src: "/proyectos/ehq-escritorio.webp", ancho: 1600, alto: 1000, reducidas: [640, 960, 1280] },
      movil: { src: "/proyectos/ehq-movil.webp", ancho: 640, alto: 1280, reducidas: [160, 320] },
      alt: {
        es: "Portada de la tienda Entre Huevos y Quesos: menú de productos, buscador, carrito y una foto del local.",
        en: "Entre Huevos y Quesos store home page: product menu, search, cart, and a photo of the shop.",
      },
    },
  },
];

/** El resto de los destacados, en la tabla. */
export const OTROS_DESTACADOS: Proyecto[] = [
  {
    slug: "sisga",
    nombre: "SISGA",
    tipo: { es: "Gestión de activos fijos y almacén", en: "Fixed-asset and warehouse management" },
    rubro: { es: "Sector público, inventario", en: "Public sector, inventory" },
    estado: "demo-licitacion",
    anio: 2026,
    resumen: {
      es: "Inventario de activos fijos y almacén con etiquetas, escáner, depreciación y portal para funcionarios.",
      en: "Fixed-asset and warehouse inventory with labels, scanning, depreciation, and a self-service portal for staff.",
    },
    tamano: { es: "18 modelos de datos, 66 pruebas automatizadas", en: "18 data models, 66 automated tests" },
    enlace: {
      url: "https://inventario.aeroconce.cl",
      texto: { es: "Probar la demo", en: "Try the demo" },
    },
  },
  {
    slug: "mantenimiento-hospitalario",
    nombre: "Plataforma de mantenimiento hospitalario",
    nombreEn: "Hospital maintenance platform",
    tipo: { es: "Mantenimiento de equipos e instalaciones", en: "Equipment and facility maintenance" },
    rubro: { es: "Salud, mantenimiento", en: "Healthcare, maintenance" },
    estado: "demo-licitacion",
    anio: 2026,
    resumen: {
      es: "Registro, planificación y trazabilidad del mantenimiento de equipos e instalaciones de un hospital.",
      en: "Records, schedules, and traces the maintenance of a hospital's equipment and facilities.",
    },
    tamano: {
      es: "45 tablas, 32 pantallas, 818 pruebas automatizadas",
      en: "45 tables, 32 screens, 818 automated tests",
    },
  },
  {
    slug: "confirmacitas",
    nombre: "ConfirmaCitas",
    tipo: { es: "Confirmación automática de citas de salud", en: "Automatic health appointment confirmation" },
    rubro: { es: "Salud, atención primaria", en: "Healthcare, primary care" },
    estado: "demo-licitacion",
    anio: 2026,
    resumen: {
      es: "Un centro de salud confirma sus citas por WhatsApp, SMS y llamada automática, y reasigna los cupos cancelados.",
      en: "A primary-care clinic confirms appointments by WhatsApp, SMS, and automated call, and reassigns cancelled slots.",
    },
    tamano: {
      es: "26 modelos de datos, 25 pantallas, 100 pruebas automatizadas",
      en: "26 data models, 25 screens, 100 automated tests",
    },
  },
  {
    slug: "sanelian",
    nombre: "Sanelian",
    tipo: { es: "Escala de San Elián", en: "Saint Elian wound score" },
    rubro: { es: "Salud", en: "Healthcare" },
    estado: "produccion",
    resumen: {
      es: "Calcula la severidad de las heridas de pie diabético según la Escala de San Elián. Hecha para la Sociedad Chilena de Diabetología.",
      en: "Scores the severity of diabetic foot wounds with the Saint Elian Wound Score System. Built for the Sociedad Chilena de Diabetología (SOCHIDIAB).",
    },
    tamano: { es: "25 pruebas automatizadas", en: "25 automated tests" },
  },
  {
    slug: "hotel-de-la-costa",
    nombre: "Hotel de la Costa",
    tipo: { es: "Sistema administrativo", en: "Back-office system" },
    rubro: { es: "Hotelería", en: "Hospitality" },
    estado: "produccion",
    resumen: {
      es: "Recepción, habitaciones, pagos, inventario y cuentas del hotel en un solo sistema.",
      en: "Front desk, rooms, payments, inventory, and the hotel's accounts in one system.",
    },
    tamano: { es: "19 modelos de datos, 15 pantallas", en: "19 data models, 15 screens" },
  },
  {
    slug: "innovautos",
    nombre: "Innovautos",
    tipo: { es: "Sitio web, sistema del taller y app móvil", en: "Website, workshop system, and mobile app" },
    rubro: { es: "Automotriz", en: "Automotive" },
    estado: "cliente",
    resumen: {
      es: "Venta de vehículos usados en línea, administración de ventas y reservas, y gestión del taller desde el celular.",
      en: "Used-car sales online, sales and booking administration, and workshop management from a phone.",
    },
    tamano: { es: "Sitio web, panel web y app móvil", en: "Website, web admin panel, and mobile app" },
  },
  {
    slug: "influence-chile",
    nombre: "Influence Chile",
    tipo: { es: "Sitio web de agencia", en: "Agency website" },
    rubro: { es: "Marketing", en: "Marketing" },
    estado: "cliente",
    resumen: {
      es: "Sitio de una agencia de community manager, con páginas de planes por rubro.",
      en: "Website for a social media agency, with plan pages by industry.",
    },
  },
];
