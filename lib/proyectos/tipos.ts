/**
 * Tipos de los proyectos del portafolio. Los datos viven en `datos.ts` y salen
 * del documento "Proyectos para el portafolio" (cifras tomadas del código de
 * cada repositorio).
 */

export type Idioma = "es" | "en";

/** Un texto en los dos idiomas del sitio. */
export interface Texto {
  es: string;
  en: string;
}

/**
 * En qué situación está un proyecto. Se muestra siempre, para no dar a
 * entender que una demo es un sistema en uso.
 * - produccion: en uso por el cliente.
 * - cliente: trabajo entregado a un cliente.
 * - demo-licitacion: sistema completo construido para postular a una licitación.
 * - demo-navegable: interfaz completa con datos de ejemplo.
 * - academico / personal: trabajos de estudio o propios.
 */
export type Estado =
  | "produccion"
  | "cliente"
  | "demo-licitacion"
  | "demo-navegable"
  | "academico"
  | "personal";

export interface Captura {
  /** La imagen en su tamaño completo. */
  src: string;
  ancho: number;
  alto: number;
  /**
   * Anchos de las versiones reducidas que existen junto a `src`, con el ancho
   * en el nombre (`captura.webp` y `captura-640.webp`). El navegador descarga
   * la que le alcanza para la pantalla, en vez de la completa.
   */
  reducidas?: number[];
}

export interface Proyecto {
  /** Identificador estable, en minúsculas y con guiones. */
  slug: string;
  /** Nombre del proyecto. Los nombres propios no se traducen. */
  nombre: string;
  /** Solo para nombres descriptivos, que sí se traducen. */
  nombreEn?: string;
  /** Qué clase de sistema o sitio es. */
  tipo: Texto;
  rubro: Texto;
  estado: Estado;
  /** Año de la licitación, cuando el proyecto es una demo para postular. */
  anio?: number;
  resumen: Texto;
  /** Lo principal que hace, en frases cortas. Solo en los que van en grande. */
  puntos?: Texto[];
  /** Tamaño del sistema según su código. */
  tamano?: Texto;
  /** Tecnologías principales, de la más general a la más específica. */
  tecnologias?: string[];
  /** Dirección pública comprobada. Sin enlace si el sitio no responde. */
  enlace?: { url: string; texto: Texto };
  /** Página con el caso completo, en los idiomas en que exista. */
  caso?: Partial<Record<Idioma, { href: string; texto: string }>>;
  capturas?: { escritorio: Captura; movil: Captura; alt: Texto };
}
