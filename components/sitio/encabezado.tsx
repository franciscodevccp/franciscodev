/**
 * Barra superior del diseño nuevo: marca, navegación, cambio de idioma y
 * acceso a WhatsApp. No guarda estado: queda fija arriba solo con CSS.
 */
import Image from "next/image";
import Link from "next/link";
import { IconoWhatsApp } from "./icono-whatsapp";

export interface EnlaceNav {
  texto: string;
  href: string;
}

export function Encabezado({
  idioma,
  inicio,
  enlaces,
  cta,
  hrefWhatsApp,
  etiquetaNav,
  etiquetaIdiomas,
  rutasIdioma = { es: "/", en: "/en" },
}: {
  idioma: "es" | "en";
  /** Ruta de la portada en el idioma actual. */
  inicio: string;
  enlaces: EnlaceNav[];
  cta: string;
  hrefWhatsApp: string;
  etiquetaNav: string;
  etiquetaIdiomas: string;
  /** A dónde lleva el cambio de idioma: la misma página en cada idioma (por defecto, la portada). */
  rutasIdioma?: { es: string; en: string };
}) {
  return (
    <header className="encabezado">
      <div className="contenedor encabezado__fila">
        <Link href={inicio} className="encabezado__marca">
          <Image src="/marca.png" alt="" width={36} height={36} priority />
          <span>Francisco Dev</span>
        </Link>

        <nav className="encabezado__nav" aria-label={etiquetaNav}>
          {enlaces.map((enlace) => (
            <a key={enlace.href} href={enlace.href}>
              {enlace.texto}
            </a>
          ))}
        </nav>

        <div className="encabezado__acciones">
          <div className="encabezado__idiomas" role="group" aria-label={etiquetaIdiomas}>
            <Link href={rutasIdioma.es} hrefLang="es" lang="es" aria-current={idioma === "es" ? "page" : undefined}>
              ES
            </Link>
            <Link href={rutasIdioma.en} hrefLang="en" lang="en" aria-current={idioma === "en" ? "page" : undefined}>
              EN
            </Link>
          </div>
          <a href={hrefWhatsApp} target="_blank" rel="noopener noreferrer" className="boton boton--compacto" aria-label={cta}>
            <IconoWhatsApp size={18} />
            <span className="encabezado__cta-texto">{cta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
