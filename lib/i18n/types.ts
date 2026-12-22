/**
 * Textos del sitio, un diccionario por idioma (`es.tsx` y `en.tsx`). Los
 * componentes son los mismos para ambos idiomas y solo cambia el diccionario,
 * para que las dos versiones no puedan desalinearse en estructura ni estilos.
 */
import type { ClaveCapa } from "@/lib/tecnologias";

/** Un pendiente de la mesa de la portada, ya como fila del sistema. */
export interface FilaMesa {
  tipo: string;
  detalle: string;
  estado: string;
}

export interface Dict {
  /** Mensajes prellenados de los enlaces wa.me, en el idioma de la página. */
  wa: {
    contact: string;
    assessment: string;
    sell: string;
    ops: string;
    software: string;
  };
  /** Asunto y cuerpo del mailto de contacto. */
  email: { subject: string; body: string };
  /**
   * Etiqueta del botón de correo que acompaña a cada botón de WhatsApp.
   * Solo /en lo define: en EE. UU. no todos usan WhatsApp.
   */
  emailCta?: string;
  nav: {
    cta: string;
    proyectos: string;
    servicios: string;
    proceso: string;
    sobreMi: string;
    /** Nombres accesibles de la navegación y del cambio de idioma. */
    etiqueta: string;
    idiomas: string;
    /** Enlace para saltar la barra superior; solo se ve al navegar con teclado. */
    saltar: string;
  };
  hero: {
    /**
     * Las dos líneas del titular, cada una partida en dos trozos. La primera
     * (lo manual) va manuscrita y siempre en una línea; la segunda (lo
     * digital) va en la letra del sistema y en celular se parte en sus trozos.
     */
    lineas: [[string, string], [string, string]];
    /**
     * Tamaños del titular como porcentaje del ancho de su columna (cqw),
     * medidos con las letras reales. `ajusteTitular`: la línea digital llena
     * la columna en una línea; `ajusteTitularMovil`: en dos (celular);
     * `ajusteMano`: la línea manuscrita llenaría la columna (se usa a menos).
     */
    ajusteTitular: number;
    ajusteTitularMovil: number;
    ajusteMano: number;
    /**
     * La mesa de la portada: cinco pendientes de un mismo negocio. Cada uno
     * trae el texto de su papel (vista manual) y su fila (vista digital).
     */
    mesa: {
      /** Nombre accesible de la figura completa. */
      etiqueta: string;
      manual: string;
      digital: string;
      /** Nombre accesible del par de botones que cambia la vista. */
      cambiar: string;
      pieManual: string;
      pieDigital: string;
      columnas: [string, string, string];
      nota: { texto: string; fila: FilaMesa };
      planilla: {
        archivo: string;
        columnas: [string, string];
        filas: [string, string][];
        /** Última fila: el mes cuya fórmula quedó rota. */
        ultimoMes: string;
        error: string;
        fila: FilaMesa;
      };
      mensaje: { titulo: string; hace: string; texto: string; pendiente: string; fila: FilaMesa };
      comprobante: {
        titulo: string;
        detalle: string;
        fecha: string;
        monto: string;
        origen: string;
        /** Lo que alguien anotó a mano sobre el comprobante. */
        apunte: string;
        fila: FilaMesa;
      };
      agenda: { dia: string; linea: string; choque: string; fila: FilaMesa };
    };
    entrada: string;
    /** Línea chica bajo el botón: lo que la persona recibe sin pagar. */
    promesa: string;
    verProyectos: string;
    ctaPrimary: string;
  };
  /** Sección de proyectos de la portada (los proyectos están en lib/proyectos). */
  proyectos: {
    titulo: string;
    entrada: string;
    /** Etiquetas de la ficha de cada proyecto. */
    estado: string;
    rubro: string;
    tamano: string;
    hechoCon: string;
    /** Título y columnas del registro con el resto de los destacados. */
    otros: string;
    columnas: [string, string, string, string];
    /** Aviso para lectores de pantalla en los enlaces que salen del sitio. */
    seAbreAparte: string;
  };
  /** Sección de servicios de la portada. */
  servicios: {
    titulo: string;
    entrada: string;
    /** Nombres de las columnas: cómo se trabaja hoy, el sistema y qué incluye. */
    columnas: [string, string, string];
    ejemplo: string;
    consultar: string;
    filas: {
      /** Lo que diría hoy quien lleva el negocio a mano (va entre comillas). */
      hoy: string;
      nombre: string;
      descripcion: string;
      incluye: string[];
      /** Proyecto real del portafolio que sirve de ejemplo. */
      ejemplo: string;
    }[];
    rubros: string;
  };
  /** Sección de proceso de la portada. */
  proceso: {
    titulo: string;
    entrada: string;
    sinCosto: string;
    recibes: string;
    pasos: { titulo: string; descripcion: string; recibes: string; sinCosto: boolean }[];
  };
  sobreMi: {
    titulo: string;
    lema: string;
    presentacion: string[];
    firma: string;
    datosTitulo: string;
    datos: { etiqueta: string; valor: string; detalle: string }[];
    whatsapp: string;
    correo: string;
  };
  tecnologias: {
    titulo: string;
    entrada: string;
    columnas: [string, string, string];
    filas: Record<ClaveCapa, { parte: string; paraQue: string }>;
  };
  preguntas: {
    titulo: string;
    entrada: string;
    items: { pregunta: string; respuesta: string }[];
    /** Invitación a preguntar otra cosa, al lado de la lista. */
    otra: { titulo: string; texto: string; whatsapp: string; correo: string };
  };
  pie: {
    /** Invitación final a conversar; el botón usa el texto de `hero.ctaPrimary`. */
    cierre: { titulo: string; texto: string; correo: string };
    descripcion: string;
    navTitulo: string;
    /** Nombre accesible de la navegación del pie. */
    navEtiqueta: string;
    contactoTitulo: string;
    whatsapp: string;
    correo: string;
    derechos: string;
  };
}
