/**
 * Herramientas con las que están hechos los proyectos, agrupadas por la parte
 * del sistema que resuelven. Los nombres no se traducen; el texto de cada fila
 * está en lib/i18n. Salen de las fichas de los proyectos publicados.
 */
export const CAPAS = [
  { clave: "pantallas", herramientas: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native"] },
  { clave: "servidor", herramientas: ["Node.js", "Python"] },
  { clave: "datos", herramientas: ["PostgreSQL", "Prisma", "Drizzle ORM", "Supabase"] },
  {
    clave: "conexiones",
    herramientas: ["Webpay Plus", "Flow", "WhatsApp Cloud API", "Resend", "Bsale", "OpenAI", "Gemini", "Claude"],
  },
  { clave: "pruebas", herramientas: ["Vitest", "Playwright"] },
  { clave: "publicacion", herramientas: ["Linux", "nginx", "Docker", "GitHub Actions"] },
] as const;

export type ClaveCapa = (typeof CAPAS)[number]["clave"];
