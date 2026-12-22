import type { Metadata } from "next";
import "../globals.css";
import "../diseno.css";
import { clasesFuentes } from "../fuentes";
import { URL_SITIO } from "@/lib/contacto";
import { IMAGEN_COMPARTIR, datosNegocio } from "@/lib/buscadores";

// Título y descripción: lo que se lee en el resultado de Google. Los de
// openGraph y twitter van bajo la imagen cuando alguien comparte el enlace.
const descripcionCompartir =
  "Tiendas en línea, sistemas de reservas y paneles de administración. Ves la maqueta y el presupuesto antes de decidir.";

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: "Software a medida para negocios en Chile | Francisco Dev",
  description:
    "Construyo tiendas en línea, sistemas de reservas y paneles de administración a medida. Ves la maqueta y el presupuesto antes de decidir. Remoto, desde Chile.",
  authors: [{ name: "Francisco Dev" }],
  alternates: {
    canonical: '/',
    languages: {
      'es-419': '/',
      'en': '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: "Francisco Dev | Software a medida para negocios",
    description: descripcionCompartir,
    url: URL_SITIO,
    siteName: 'Francisco Dev',
    type: "website",
    locale: "es_CL",
    alternateLocale: ["en_US"],
    images: [IMAGEN_COMPARTIR.es],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Francisco Dev | Software a medida para negocios",
    description: descripcionCompartir,
    images: [{ url: IMAGEN_COMPARTIR.es.url, alt: IMAGEN_COMPARTIR.es.alt }],
  },
};

// Datos estructurados (schema.org) del negocio, en español
const jsonLd = datosNegocio("es");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={clasesFuentes}>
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
