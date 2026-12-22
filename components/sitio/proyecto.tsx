/**
 * Piezas con las que se muestra un proyecto, compartidas por la sección de
 * proyectos de la portada y por las páginas de caso de estudio.
 */
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ESTADOS, nombreEstado } from "@/lib/proyectos/datos";
import type { Captura, Idioma, Proyecto } from "@/lib/proyectos/tipos";

/**
 * Una captura con sus versiones reducidas. Va con <img> y no con next/image
 * porque el sitio se exporta estático y ahí next/image no genera tamaños: así
 * un celular no descarga la imagen completa de escritorio.
 */
export function ImagenCaptura({
  captura,
  alt,
  anchoEnPantalla,
  className,
  prioritaria = false,
}: {
  captura: Captura;
  alt: string;
  /** Valor del atributo `sizes`. */
  anchoEnPantalla: string;
  className: string;
  /** Para la imagen que se ve al abrir la página: se pide de inmediato, sin esperar al scroll. */
  prioritaria?: boolean;
}) {
  const versiones = [
    ...(captura.reducidas ?? []).map((ancho) => `${captura.src.replace(/\.webp$/, `-${ancho}.webp`)} ${ancho}w`),
    `${captura.src} ${captura.ancho}w`,
  ];

  return (
    // eslint-disable-next-line @next/next/no-img-element -- ver el comentario de arriba
    <img
      className={className}
      src={captura.src}
      srcSet={versiones.join(", ")}
      sizes={anchoEnPantalla}
      alt={alt}
      width={captura.ancho}
      height={captura.alto}
      loading={prioritaria ? "eager" : "lazy"}
      fetchPriority={prioritaria ? "high" : undefined}
      decoding="async"
    />
  );
}

/** El estado del proyecto. El punto lleno o vacío repite lo que dice el color. */
export function EtiquetaEstado({ proyecto, idioma }: { proyecto: Proyecto; idioma: Idioma }) {
  return (
    <span className={`estado estado--${ESTADOS[proyecto.estado].uso}`}>{nombreEstado(proyecto, idioma)}</span>
  );
}

/** Enlace que sale del sitio: se abre en otra pestaña y lo avisa. */
export function EnlaceExterno({ href, aviso, children }: { href: string; aviso: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="enlace enlace--externo">
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
      <span className="solo-lectores"> ({aviso})</span>
    </a>
  );
}
