/**
 * Página 404 de todo el sitio. Al exportar queda como /404.html, que es lo que
 * Cloudflare Pages muestra para cualquier dirección que no existe.
 *
 * Es un documento completo, con su propio <html>, porque el sitio tiene dos
 * layouts raíz (es y en) y ninguno envuelve una dirección inexistente. Va en
 * español, con una salida en inglés: no se sabe desde qué idioma llegó la visita.
 *
 * Repite las dos voces de la portada: la pregunta va escrita a mano y la
 * respuesta, en la letra del sistema.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import "./diseno.css";
import { clasesFuentes } from "./fuentes";

export const metadata: Metadata = {
  title: "Página no encontrada | Francisco Dev",
  description: "La dirección que abriste no existe en franciscodev.cl.",
};

export default function NoEncontrada() {
  return (
    <html lang="es" className={clasesFuentes}>
      <body className="antialiased">
        <header className="encabezado">
          <div className="contenedor encabezado__fila">
            <Link href="/" className="encabezado__marca">
              <Image src="/marca.png" alt="" width={36} height={36} priority />
              <span>Francisco Dev</span>
            </Link>
          </div>
        </header>

        <main className="perdida">
          <div className="contenedor">
            <p className="perdida__mano">¿Dónde quedó ese papel?</p>
            <h1 className="titular perdida__titulo">Esta página no existe.</h1>
            <p className="perdida__texto">
              Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.
            </p>
            <div className="perdida__acciones">
              <Link href="/" className="enlace">
                Volver al inicio
              </Link>
              <Link href="/#proyectos" className="enlace">
                Ver proyectos
              </Link>
            </div>
            <p className="perdida__ingles" lang="en">
              This page doesn’t exist.{" "}
              <Link href="/en" className="enlace" hrefLang="en">
                Go to the home page in English
              </Link>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
