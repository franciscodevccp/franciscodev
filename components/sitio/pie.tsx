/**
 * Pie del sitio: primero la invitación final a conversar y, debajo, la marca,
 * los enlaces a las secciones y los datos de contacto.
 */
import type { ReactNode } from "react";
import Link from "next/link";
import type { Dict } from "@/lib/i18n/types";
import { CORREO, TELEFONO_VISIBLE } from "@/lib/contacto";
import type { EnlaceNav } from "./encabezado";

interface Props {
  textos: Dict["pie"];
  /** Ruta de la portada en el idioma actual. */
  inicio: string;
  /** Acciones de la invitación final: el botón principal y el correo. */
  acciones: ReactNode;
  enlaces: EnlaceNav[];
  hrefWhatsApp: string;
  hrefCorreo: string;
  /** Aviso para lectores de pantalla en los enlaces que abren otra pestaña. */
  aviso: string;
}

export function Pie({ textos, inicio, acciones, enlaces, hrefWhatsApp, hrefCorreo, aviso }: Props) {
  // El correo es largo: se le marca dónde puede cortarse si no cabe en una línea
  const [usuario, dominio] = CORREO.split("@");

  return (
    <footer className="pie">
      <div className="contenedor">
        <section id="contacto" aria-labelledby="pie-titulo">
          <h2 id="pie-titulo" className="titular pie__titulo">
            {textos.cierre.titulo}
          </h2>
          <p className="pie__texto">{textos.cierre.texto}</p>
          <div className="pie__acciones">{acciones}</div>
        </section>

        <div className="pie__datos">
          <div className="pie__marca">
            <Link href={inicio} className="pie__nombre">
              Francisco Dev
            </Link>
            <p>{textos.descripcion}</p>
          </div>

          <nav aria-label={textos.navEtiqueta}>
            <h3 className="pie__subtitulo">{textos.navTitulo}</h3>
            <ul className="pie__lista" role="list">
              {enlaces.map((enlace) => (
                <li key={enlace.href}>
                  <a href={enlace.href}>{enlace.texto}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            {/* El título va solo para lectores de pantalla: a la vista, "WhatsApp"
                y "Correo" ya hacen de rótulo */}
            <h3 className="solo-lectores">{textos.contactoTitulo}</h3>
            <dl className="pie__contacto">
              <div>
                <dt>{textos.whatsapp}</dt>
                <dd>
                  <a href={hrefWhatsApp} target="_blank" rel="noopener noreferrer">
                    {TELEFONO_VISIBLE}
                    <span className="solo-lectores"> ({aviso})</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt>{textos.correo}</dt>
                <dd>
                  <a href={hrefCorreo}>
                    {usuario}
                    <wbr />@{dominio}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <p className="pie__legal">
          © {new Date().getFullYear()} Francisco Dev. {textos.derechos}
        </p>
      </div>
    </footer>
  );
}
