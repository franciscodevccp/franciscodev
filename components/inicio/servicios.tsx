/**
 * Sección de servicios: tres filas que parten de cómo trabaja hoy el negocio
 * (en letra manuscrita, la misma de los papeles de la portada) y muestran al
 * lado el sistema que lo resuelve, qué incluye y un proyecto real de ejemplo.
 */
import type { Dict } from "@/lib/i18n/types";
import { IconoWhatsApp } from "@/components/sitio/icono-whatsapp";

interface Props {
  textos: Dict["servicios"];
  /** Un enlace de WhatsApp por fila, con el mensaje ya escrito. */
  enlacesWhatsApp: string[];
  /** Aviso para lectores de pantalla en los enlaces que salen del sitio. */
  aviso: string;
}

export function Servicios({ textos, enlacesWhatsApp, aviso }: Props) {
  const [columnaHoy] = textos.columnas;

  return (
    <section id="servicios" className="seccion servicios">
      <div className="contenedor">
        <header className="seccion__cabeza">
          <h2 className="titular seccion__titulo">{textos.titulo}</h2>
          <p className="seccion__entrada">{textos.entrada}</p>
        </header>

        <ul className="servicios__lista" role="list">
          {/* Los nombres de columna solo se ven en pantallas anchas */}
          <li className="servicios__cabecera" aria-hidden="true">
            {textos.columnas.map((columna) => (
              <span key={columna}>{columna}</span>
            ))}
          </li>
          {textos.filas.map((fila, i) => (
            <li key={fila.nombre} className="servicio">
              {/* Lo que diría hoy quien lleva el negocio a mano */}
              <p className="servicio__hoy">
                <span className="solo-lectores">{columnaHoy}: </span>
                {fila.hoy}
              </p>
              <div className="servicio__sistema">
                <h3 className="servicio__nombre">{fila.nombre}</h3>
                <p className="servicio__descripcion">{fila.descripcion}</p>
              </div>
              <div className="servicio__detalle">
                <ul className="puntos" role="list">
                  {fila.incluye.map((punto) => (
                    <li key={punto}>{punto}</li>
                  ))}
                </ul>
                <p className="servicio__ejemplo">
                  <span>{textos.ejemplo}:</span> {fila.ejemplo}
                </p>
                <a
                  href={enlacesWhatsApp[i]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="enlace enlace--whatsapp servicio__consultar"
                >
                  <IconoWhatsApp size={18} />
                  {textos.consultar}
                  <span className="solo-lectores">
                    : {fila.nombre} ({aviso})
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ul>

        <p className="servicios__rubros">{textos.rubros}</p>
      </div>
    </section>
  );
}
