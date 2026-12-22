/**
 * Diccionario en español. El orden de las claves sigue el orden de las
 * secciones de la portada.
 */
import type { Dict } from "./types";

export const es: Dict = {
  wa: {
    contact: "Hola Francisco, vi tu página web y me gustaría más información sobre tus servicios.",
    assessment: "Hola Francisco, me gustaría agendar una asesoría gratuita para mi negocio.",
    sell: "Hola Francisco, quiero vender en línea: una tienda o sitio de venta con pagos integrados.",
    ops: "Hola Francisco, quiero ordenar y controlar mi operación con un sistema administrativo.",
    software: "Hola Francisco, necesito software a medida para web y móvil.",
  },
  email: {
    subject: "Proyecto de software — Francisco Dev",
    body: "Hola Francisco:\n\nCuéntame sobre mi proyecto:\n- Qué necesito:\n- Mi negocio / país:\n- Plazo aproximado:\n",
  },
  nav: {
    cta: "Hablemos",
    proyectos: "Proyectos",
    servicios: "Servicios",
    proceso: "Proceso",
    sobreMi: "Sobre mí",
    etiqueta: "Secciones",
    idiomas: "Idioma",
    saltar: "Saltar al contenido",
  },
  hero: {
    lineas: [
      ["Del caos", "manual"],
      ["al control", "digital."],
    ],
    ajusteTitular: 10.5,
    ajusteTitularMovil: 18.4,
    ajusteMano: 14.9,
    mesa: {
      etiqueta: "Ejemplo: cinco pendientes de un negocio, primero sueltos y después ordenados en un sistema",
      manual: "Manual",
      digital: "Digital",
      cambiar: "Cambiar la vista del ejemplo",
      pieManual: "Cinco pendientes, cinco lugares distintos.",
      pieDigital: "Los mismos cinco, en un solo lugar.",
      columnas: ["Tipo", "Detalle", "Estado"],
      nota: {
        texto: "Llamar a don Luis. ¿Llega viernes o sábado?",
        fila: { tipo: "Recordatorio", detalle: "Luis Soto llega el viernes\u00a013", estado: "Confirmado" },
      },
      planilla: {
        archivo: "reservas_FINAL_v3.xlsx",
        columnas: ["Mes", "Ingresos"],
        filas: [
          ["Enero", "$980.000"],
          ["Febrero", "$1.105.000"],
        ],
        ultimoMes: "Marzo",
        error: "#¡REF!",
        fila: { tipo: "Ingresos", detalle: "Marzo: $1.240.000", estado: "Se calcula solo" },
      },
      mensaje: {
        titulo: "Mensaje nuevo",
        hace: "hace 2 días",
        texto: "Hola, ¿tienen cabaña para el sábado?",
        pendiente: "Sin responder",
        fila: { tipo: "Consulta", detalle: "Cabaña para el sábado\u00a014", estado: "Respondida" },
      },
      comprobante: {
        titulo: "COMPROBANTE",
        detalle: "Transferencia recibida",
        fecha: "11/03 10:42",
        monto: "$40.000",
        origen: "Origen: ****4821",
        apunte: "¿de quién?",
        fila: { tipo: "Pago", detalle: "Abono de $40.000, familia Rojas", estado: "Asignado" },
      },
      agenda: {
        dia: "Sábado 14",
        linea: "Cabaña 3: Rojas",
        choque: "Cabaña 3: Muñoz??",
        fila: { tipo: "Reserva", detalle: "Cabaña\u00a03, sábado\u00a014: familia Rojas", estado: "Sin doble reserva" },
      },
    },
    entrada: "Construyo tiendas en línea, sistemas de reservas y paneles de administración para negocios que ya no caben en una planilla.",
    promesa: "La maqueta y el presupuesto no tienen costo.",
    verProyectos: "Ver proyectos",
    ctaPrimary: "Agendar asesoría gratis",
  },
  proyectos: {
    titulo: "Proyectos",
    entrada:
      "Sistemas y sitios que diseñé, construí y publiqué. Cada uno dice en qué estado está: en uso por el cliente, entregado o hecho como demo para postular a una licitación.",
    estado: "Estado",
    rubro: "Rubro",
    tamano: "Tamaño",
    hechoCon: "Hecho con",
    otros: "Más proyectos destacados",
    columnas: ["Proyecto", "Qué hace", "Estado", "Tamaño"],
    seAbreAparte: "se abre en otra pestaña",
  },
  servicios: {
    titulo: "Servicios",
    entrada: "Parto de cómo trabaja tu negocio hoy y construyo el sistema a su medida.",
    columnas: ["Hoy", "Con un sistema a medida", "Incluye"],
    ejemplo: "Ejemplo",
    consultar: "Consultar por WhatsApp",
    filas: [
      {
        hoy: "“Vendo por WhatsApp y cobro por transferencia.”",
        nombre: "Vender en línea",
        descripcion: "Tiendas y sitios de venta con pagos integrados, listos para recibir pedidos y cobrar en línea.",
        incluye: ["Catálogo y carrito de compra", "Pagos en línea integrados", "Tienda abierta las 24 horas"],
        ejemplo: "Entre Huevos y Quesos",
      },
      {
        hoy: "“Las reservas y el stock los llevo en una planilla.”",
        nombre: "Ordenar y controlar tu operación",
        descripcion: "Sistemas de administración, inventario y reservas para tener toda la operación en un solo lugar.",
        incluye: ["Inventario y reservas", "Toda la operación centralizada", "Reportes en tiempo real"],
        ejemplo: "Domos El Tabo y Hotel de la Costa",
      },
      {
        hoy: "“En terreno anotamos en papel y después lo pasamos al computador.”",
        nombre: "Trabajar desde cualquier dispositivo",
        descripcion: "Aplicaciones web y móviles que funcionan bien en cualquier pantalla: computador, tablet o celular.",
        incluye: ["Web y móvil a medida", "Se adapta a cualquier pantalla", "Acceso desde donde estés"],
        ejemplo: "Innovautos",
      },
    ],
    rubros: "Rubros en los que ya trabajé: turismo y hotelería, salud, alimentos, automotriz y marketing.",
  },
  proceso: {
    titulo: "Proceso",
    entrada: "Cuatro etapas. Las dos primeras no tienen costo: ves la maqueta y el presupuesto antes de decidir.",
    sinCosto: "Sin costo",
    recibes: "Recibes",
    pasos: [
      {
        titulo: "Diagnóstico",
        descripcion: "Conversamos sobre cómo trabajas hoy e identifico dónde pierdes tiempo y dinero.",
        recibes: "Un resumen de tu problema principal",
        sinCosto: true,
      },
      {
        titulo: "Diseño a medida",
        descripcion: "Dibujo cómo va a funcionar la solución y te la muestro en una maqueta.",
        recibes: "Maqueta y presupuesto",
        sinCosto: true,
      },
      {
        titulo: "Desarrollo",
        descripcion: "Construyo el sistema y te muestro los avances cada semana.",
        recibes: "El sistema funcionando",
        sinCosto: false,
      },
      {
        titulo: "Acompañamiento",
        descripcion: "Capacito a tu equipo, con videos explicativos y soporte inicial.",
        recibes: "Manuales y garantía",
        sinCosto: false,
      },
    ],
  },
  sobreMi: {
    titulo: "Sobre mí",
    lema: "Tecnología que se adapta a tu negocio, no al revés.",
    presentacion: [
      "Soy Francisco, desarrollador de software. No vendo sistemas enlatados: antes de escribir código converso contigo y con tu equipo para entender cómo trabajan hoy.",
      "Con eso diseño y construyo el sistema, para que dejen de hacer a mano lo que se puede automatizar y tengan la información del negocio en un solo lugar.",
    ],
    firma: "Francisco",
    datosTitulo: "Cómo es trabajar conmigo",
    datos: [
      {
        etiqueta: "Con quién hablas",
        valor: "Directo conmigo",
        detalle: "Quien te responde es quien diseña y programa tu sistema.",
      },
      { etiqueta: "Dónde", valor: "En Chile, 100% remoto", detalle: "Con clientes de toda Latinoamérica." },
      { etiqueta: "Avances", valor: "Cada semana", detalle: "Por WhatsApp y videollamada." },
      { etiqueta: "Acuerdo", valor: "Con contrato", detalle: "Define alcance, plazos y pagos por etapas." },
      {
        etiqueta: "Después de la entrega",
        valor: "Garantía y acompañamiento",
        detalle: "Si aparece un error técnico en ese periodo, lo soluciono sin costo.",
      },
    ],
    whatsapp: "Conversemos por WhatsApp",
    correo: "Escríbeme un correo",
  },
  tecnologias: {
    titulo: "Tecnologías",
    entrada:
      "Con esto están hechos los proyectos de arriba. La base es de código abierto y de uso extendido: no depende de licencias ni de un solo proveedor.",
    columnas: ["Parte del sistema", "Para qué sirve", "Herramientas"],
    filas: {
      pantallas: {
        parte: "Pantallas",
        paraQue: "Lo que ves y usas: sitios, paneles de administración y apps móviles.",
      },
      servidor: { parte: "Servidor", paraQue: "Las reglas del negocio: cálculos, permisos y tareas programadas." },
      datos: { parte: "Datos", paraQue: "Donde queda guardada la información." },
      conexiones: {
        parte: "Conexiones",
        paraQue: "Pagos en línea, WhatsApp, correo, facturación y asistentes con IA.",
      },
      pruebas: {
        parte: "Pruebas",
        paraQue: "Revisiones automáticas para que un cambio no rompa lo que ya funciona.",
      },
      publicacion: { parte: "Publicación", paraQue: "Donde vive el sistema y cómo llegan los cambios." },
    },
  },
  preguntas: {
    titulo: "Preguntas frecuentes",
    entrada: "Lo que más me preguntan antes de empezar un proyecto.",
    items: [
      {
        pregunta: "¿Cuánto cuesta un sistema a medida?",
        respuesta:
          "Depende de lo que necesites. Las dos primeras etapas no tienen costo: conversamos, te muestro una maqueta y recibes el presupuesto antes de decidir. Si seguimos, los pagos van por etapas y quedan definidos en el contrato.",
      },
      {
        pregunta: "¿Tengo que ser experto en computación para usar lo que construyes?",
        respuesta:
          "No. Mi trabajo es convertir procesos complejos en pantallas simples, tan fáciles de usar como la app de tu banco. Además capacito a tu equipo y dejo videos explicativos, para que lo usen desde el primer día.",
      },
      {
        pregunta: "¿Puedo ver la información desde mi celular o fuera de la oficina?",
        respuesta:
          "Sí. Lo que desarrollo funciona en el navegador y se adapta a cualquier pantalla: revisas el inventario, los reportes o los pedidos desde el celular, la tablet o el computador, sin instalar nada extra.",
      },
      {
        pregunta: "¿Trabajas con empresas de cualquier tamaño e industria?",
        respuesta:
          "Sí. Ya trabajé en turismo y hotelería, salud, alimentos, automotriz y marketing. El sistema se construye por etapas: parto por lo que necesitas hoy y lo amplío después, según tu presupuesto y cómo crezca tu negocio.",
      },
      {
        pregunta: "¿Trabajas con empresas de otros países de forma remota?",
        respuesta:
          "Sí. Trabajo 100% remoto con clientes de toda Latinoamérica. Cada proyecto parte con un contrato que define alcance, plazos y pagos por etapas. Recibes avances cada semana, hablamos por WhatsApp y videollamada, y puedo darte referencias si las pides.",
      },
      {
        pregunta: "¿Qué pasa si algo falla después de la entrega?",
        respuesta:
          "Todos mis desarrollos incluyen un periodo de garantía y acompañamiento después de la entrega. Si aparece un error técnico en ese periodo, lo soluciono sin costo. También ofrezco planes de soporte a largo plazo.",
      },
      {
        pregunta: "¿Puedo justificar este gasto en mi empresa?",
        respuesta:
          "Sí. Por cada proyecto emito un comprobante por servicios profesionales de consultoría y desarrollo, para que respaldes la inversión en la contabilidad de tu empresa.",
      },
    ],
    otra: {
      titulo: "¿Tienes otra pregunta?",
      texto: "Escríbeme y la conversamos.",
      whatsapp: "Pregúntame por WhatsApp",
      correo: "Escríbeme un correo",
    },
  },
  pie: {
    cierre: {
      titulo: "Cuéntame cómo trabajas hoy.",
      texto:
        "La primera conversación y la maqueta no tienen costo: ves cómo quedaría tu sistema y el presupuesto antes de decidir.",
      correo: "Escríbeme un correo",
    },
    descripcion: "Software a medida para negocios. Trabajo remoto desde Chile.",
    navTitulo: "Secciones",
    navEtiqueta: "Pie de página",
    contactoTitulo: "Contacto",
    whatsapp: "WhatsApp",
    correo: "Correo",
    derechos: "Todos los derechos reservados.",
  },
};
