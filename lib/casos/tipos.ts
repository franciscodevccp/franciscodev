/**
 * Textos de un caso de estudio en un idioma. El resto de lo que muestra la
 * página (estado, capturas, tamaño, tecnologías, enlace al sitio) sale de la
 * ficha del proyecto en `lib/proyectos/datos.ts`, para no repetirlo.
 */
export interface TextosCaso {
  /** Título de la página en dos líneas: el cliente y lo que se logró. */
  titulo: { cliente: string; logro: string };
  entrada: string;
  /** Datos del encargo. El tamaño y las tecnologías los agrega la ficha del proyecto. */
  datos: {
    cliente: Dato;
    /** La cuenta va enlazada; el valor sigue en la misma línea. */
    audiencia: Dato & { cuenta: string; href: string };
    alcance: Dato;
    modalidad: Dato;
  };
  problema: {
    titulo: string;
    /** La frase que resume el problema: va escrita a mano, como todo lo "manual" del sitio. */
    mano: string;
    entrada: string;
    puntos: string[];
    cierre: string;
  };
  solucion: {
    titulo: string;
    entrada: string;
    piezas: { nombre: string; descripcion: string }[];
  };
  construccion: {
    titulo: string;
    entrada: string;
    /** Qué pasó en cada etapa, en el mismo orden que el proceso de la portada. */
    etapas: string[];
  };
  resultados: {
    titulo: string;
    entrada: string;
    filas: { resultado: string; detalle: string }[];
  };
  /** Enlace de vuelta a la lista de proyectos. */
  masProyectos: string;
  /** Invitación final, en el pie. */
  cierre: { titulo: string; texto: string };
  /** Mensaje de WhatsApp ya escrito para quien llega desde este caso. */
  whatsapp: string;
  /** Lo que se lee en Google y bajo la imagen al compartir el enlace. */
  meta: {
    titulo: string;
    descripcion: string;
    tituloCompartir: string;
    descripcionCompartir: string;
  };
}

interface Dato {
  etiqueta: string;
  valor: string;
}
