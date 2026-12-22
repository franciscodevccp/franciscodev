/**
 * Layout raíz de la versión en inglés (/en). Existe aparte del de (es) porque
 * el atributo lang del <html>, la metadata y el JSON-LD son por idioma, y en
 * App Router eso solo se puede cambiar con un layout raíz por grupo de rutas.
 */
import type { Metadata } from "next";
import "../globals.css";
import "../diseno.css";
import { clasesFuentes } from "../fuentes";
import { URL_SITIO } from "@/lib/contacto";
import { IMAGEN_COMPARTIR, datosNegocio } from "@/lib/buscadores";

// Título y descripción: lo que se lee en el resultado de Google. Los de
// openGraph y twitter van bajo la imagen cuando alguien comparte el enlace.
const descripcionCompartir =
  "Online stores, booking systems, and admin panels. See the mockup and a fixed quote before you decide.";

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: "Custom software for growing businesses | Francisco Dev",
  description:
    "I build online stores, booking systems, and admin panels for businesses that have outgrown the spreadsheet. See the mockup and a fixed quote before you decide.",
  authors: [{ name: "Francisco Dev" }],
  alternates: {
    canonical: '/en',
    languages: {
      'es-419': '/',
      'en': '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: "Francisco Dev | Custom software for growing businesses",
    description: descripcionCompartir,
    url: `${URL_SITIO}/en`,
    siteName: 'Francisco Dev',
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_CL"],
    images: [IMAGEN_COMPARTIR.en],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Francisco Dev | Custom software for growing businesses",
    description: descripcionCompartir,
    images: [{ url: IMAGEN_COMPARTIR.en.url, alt: IMAGEN_COMPARTIR.en.alt }],
  },
};

// Datos estructurados (schema.org) del negocio, en inglés
const jsonLd = datosNegocio("en");

export default function EnLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={clasesFuentes}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
