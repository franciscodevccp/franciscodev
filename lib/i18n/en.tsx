/**
 * Diccionario en inglés (/en): adaptación al mercado de EE. UU., no traducción
 * literal. Mismas claves y mismo orden que el diccionario en español.
 */
import type { Dict } from "./types";

export const en: Dict = {
  wa: {
    contact: "Hi Francisco, I saw your website and I'd like to know more about your services.",
    assessment: "Hi Francisco, I'd like a free assessment for my business.",
    sell: "Hi Francisco, I want to sell online: a store or sales site with integrated payments.",
    ops: "Hi Francisco, I want to organize and control my operation with an admin system.",
    software: "Hi Francisco, I need custom web and mobile software.",
  },
  email: {
    subject: "Software project — Francisco Dev",
    body: "Hi Francisco:\n\nAbout my project:\n- What I need:\n- My business / country:\n- Approximate timeline:\n",
  },
  emailCta: "Send an email",
  nav: {
    cta: "Let's talk",
    proyectos: "Projects",
    servicios: "Services",
    proceso: "Process",
    sobreMi: "About",
    etiqueta: "Sections",
    idiomas: "Language",
    saltar: "Skip to content",
  },
  hero: {
    lineas: [
      ["From manual", "chaos"],
      ["to digital", "control."],
    ],
    ajusteTitular: 10.3,
    ajusteTitularMovil: 20,
    ajusteMano: 12.4,
    mesa: {
      etiqueta: "Example: five loose ends of a business, first scattered and then organized in one system",
      manual: "Manual",
      digital: "Digital",
      cambiar: "Switch the example view",
      pieManual: "Five loose ends, five different places.",
      pieDigital: "The same five, in one place.",
      columnas: ["Type", "Detail", "Status"],
      nota: {
        texto: "Call Mr. Lewis. Friday or Saturday?",
        fila: { tipo: "Reminder", detalle: "Tom Lewis arrives Friday, March\u00a013", estado: "Confirmed" },
      },
      planilla: {
        archivo: "bookings_FINAL_v3.xlsx",
        columnas: ["Month", "Revenue"],
        filas: [
          ["January", "$9,800"],
          ["February", "$11,050"],
        ],
        ultimoMes: "March",
        error: "#REF!",
        fila: { tipo: "Revenue", detalle: "March: $12,400", estado: "Auto-calculated" },
      },
      mensaje: {
        titulo: "New message",
        hace: "2 days ago",
        texto: "Hi, do you have a cabin for Saturday?",
        pendiente: "Not answered",
        fila: { tipo: "Inquiry", detalle: "Cabin for Saturday the\u00a014th", estado: "Answered" },
      },
      comprobante: {
        titulo: "RECEIPT",
        detalle: "Transfer received",
        fecha: "03/11 10:42 AM",
        monto: "$400.00",
        origen: "From: ****4821",
        apunte: "from whom?",
        fila: { tipo: "Payment", detalle: "$400 deposit, Rojas family", estado: "Matched" },
      },
      agenda: {
        dia: "Saturday 14",
        linea: "Cabin 3: Rojas",
        choque: "Cabin 3: Muñoz??",
        fila: { tipo: "Booking", detalle: "Cabin\u00a03, Saturday\u00a014: Rojas family", estado: "No double booking" },
      },
    },
    entrada: "I build online stores, booking systems, and admin panels for businesses that have outgrown the spreadsheet.",
    promesa: "The mockup and the quote are free.",
    verProyectos: "See projects",
    ctaPrimary: "Get a free assessment",
  },
  proyectos: {
    titulo: "Projects",
    entrada:
      "Systems and sites I designed, built, and shipped. Each one states where it stands: in use by the client, delivered, or built as a demo for a public tender.",
    estado: "Status",
    rubro: "Industry",
    tamano: "Size",
    hechoCon: "Built with",
    otros: "More featured projects",
    columnas: ["Project", "What it does", "Status", "Size"],
    seAbreAparte: "opens in a new tab",
  },
  servicios: {
    titulo: "Services",
    entrada: "I start from how your business works today and build the system to fit it.",
    columnas: ["Today", "With a custom system", "Includes"],
    ejemplo: "Example",
    consultar: "Ask on WhatsApp",
    filas: [
      {
        hoy: "“I take orders by message and track payments by hand.”",
        nombre: "Sell online",
        descripcion: "Stores and sales sites with integrated payments, ready to take orders and get you paid online.",
        incluye: ["Catalog and shopping cart", "Online payments built in", "A store open 24 hours a day"],
        ejemplo: "Entre Huevos y Quesos",
      },
      {
        hoy: "“My bookings and stock live in a spreadsheet.”",
        nombre: "Organize and control your operation",
        descripcion: "Admin, inventory, and booking systems that keep your whole operation in one place.",
        incluye: ["Inventory and bookings", "Your whole operation centralized", "Real-time reports"],
        ejemplo: "Domos El Tabo and Hotel de la Costa",
      },
      {
        hoy: "“In the field we write on paper and type it up later.”",
        nombre: "Work from any device",
        descripcion: "Web and mobile apps that work well on any screen: computer, tablet, or phone.",
        incluye: ["Custom web and mobile", "Adapts to any screen", "Access from anywhere"],
        ejemplo: "Innovautos",
      },
    ],
    rubros: "Industries I've already worked in: tourism and hospitality, healthcare, food, automotive, and marketing.",
  },
  proceso: {
    titulo: "Process",
    entrada: "Four stages. The first two are free: you see the mockup and the quote before you decide.",
    sinCosto: "Free",
    recibes: "You get",
    pasos: [
      {
        titulo: "Assessment",
        descripcion: "We talk through how you work today and I pinpoint where you're losing time and money.",
        recibes: "A summary of your main problem",
        sinCosto: true,
      },
      {
        titulo: "Custom design",
        descripcion: "I map out how the solution will work and show it to you as a mockup.",
        recibes: "Mockup and fixed quote",
        sinCosto: true,
      },
      {
        titulo: "Development",
        descripcion: "I build the system and send you written progress updates every week.",
        recibes: "The working system",
        sinCosto: false,
      },
      {
        titulo: "Onboarding and support",
        descripcion: "I train your team, with how-to videos and initial support.",
        recibes: "Guides and warranty",
        sinCosto: false,
      },
    ],
  },
  sobreMi: {
    titulo: "About me",
    lema: "Technology that adapts to your business, not the other way around.",
    presentacion: [
      "I'm Francisco, a software developer. I don't sell off-the-shelf software: before writing any code, I talk with you and your team to understand how you work today.",
      "From there I design and build the system, so your team stops doing by hand what can be automated and has the business's information in one place.",
    ],
    firma: "Francisco",
    datosTitulo: "What working with me is like",
    datos: [
      {
        etiqueta: "Who you talk to",
        valor: "Directly with me",
        detalle: "The person who answers you is the one who designs and builds your system.",
      },
      {
        etiqueta: "Where",
        valor: "In Chile, 100% remote",
        detalle: "My workday overlaps with US Eastern and Central hours, so you get same-day answers.",
      },
      { etiqueta: "Progress", valor: "Every week", detalle: "Written updates, with short screen-recorded videos." },
      {
        etiqueta: "Agreement",
        valor: "A contract first",
        detalle: "In English, with a clear scope and milestone-based payments.",
      },
      {
        etiqueta: "After delivery",
        valor: "Warranty and support",
        detalle: "If a technical bug shows up in that period, I fix it at no cost.",
      },
    ],
    whatsapp: "Chat on WhatsApp",
    correo: "Send an email",
  },
  tecnologias: {
    titulo: "Technology",
    entrada:
      "This is what the projects above are built with. The foundation is open source and widely used: it doesn't depend on licenses or on a single vendor.",
    columnas: ["Part of the system", "What it does", "Tools"],
    filas: {
      pantallas: { parte: "Screens", paraQue: "What you see and use: websites, admin panels and mobile apps." },
      servidor: { parte: "Server", paraQue: "The business rules: calculations, permissions and scheduled jobs." },
      datos: { parte: "Data", paraQue: "Where the information is stored." },
      conexiones: {
        parte: "Connections",
        paraQue: "Online payments, WhatsApp, email, invoicing and AI assistants.",
      },
      pruebas: {
        parte: "Testing",
        paraQue: "Automated checks so a change doesn't break what already works.",
      },
      publicacion: { parte: "Hosting", paraQue: "Where the system runs and how changes ship." },
    },
  },
  preguntas: {
    titulo: "Common questions",
    entrada: "What I get asked most before a project starts.",
    items: [
      {
        pregunta: "How much does a custom system cost?",
        respuesta:
          "It depends on what you need. The first two stages are free: we talk, I show you a mockup, and you get a fixed quote before you decide. If we go ahead, payments are milestone-based and set out in the contract.",
      },
      {
        pregunta: "Do I need to be tech-savvy to use what you build?",
        respuesta:
          "No. My job is turning complex processes into simple screens, as easy to use as your banking app. I also train your team and leave how-to videos, so everyone can use it from day one.",
      },
      {
        pregunta: "Can I see my information from my phone, outside the office?",
        respuesta:
          "Yes. What I build runs in the browser and adapts to any screen: you check inventory, reports, or orders from your phone, tablet, or computer, with nothing extra to install.",
      },
      {
        pregunta: "Do you work with US businesses remotely?",
        respuesta:
          "Yes. I work 100% remote with clients across the US and Latin America. Every project starts with a clear scope, an English contract, and milestone-based payments. You get weekly written progress updates and references on request. I invoice in USD.",
      },
      {
        pregunta: "How do we communicate if we're in different countries?",
        respuesta:
          "In writing, and fast. I work async-first: everything goes over chat and email, with short screen-recorded videos (Loom) that show real progress. Every decision and commitment is documented, so nothing gets lost in a phone call. I'm based in Chile, which overlaps with US Eastern and Central business hours, so you get same-day responses.",
      },
      {
        pregunta: "What happens if something breaks after delivery?",
        respuesta:
          "Every project includes a warranty period and post-delivery support. If a technical bug shows up in that window, I fix it at no cost. Long-term support plans are also available.",
      },
      {
        pregunta: "Can I expense this for my business?",
        respuesta:
          "Yes. Every project comes with a professional services invoice for consulting and development, so the investment is properly documented for your books.",
      },
    ],
    otra: {
      titulo: "Have another question?",
      texto: "Write to me and we'll talk it through.",
      whatsapp: "Ask me on WhatsApp",
      correo: "Send an email",
    },
  },
  pie: {
    cierre: {
      titulo: "Tell me how you work today.",
      texto:
        "The first conversation and the mockup are free: you see what your system would look like, and the quote, before you decide.",
      correo: "Send an email",
    },
    descripcion: "Custom software for businesses. Remote, based in Chile.",
    navTitulo: "Sections",
    navEtiqueta: "Footer",
    contactoTitulo: "Contact",
    whatsapp: "WhatsApp",
    correo: "Email",
    derechos: "All rights reserved.",
  },
};
