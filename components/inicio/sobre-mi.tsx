/**
 * Sección "Sobre mí". No lleva foto: una presentación breve en primera
 * persona, firmada, y al lado los datos de cómo es trabajar con Francisco,
 * en filas de dato y valor como las de sus sistemas.
 */
import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n/types";

interface Props {
  textos: Dict["sobreMi"];
  /** Enlaces de contacto (WhatsApp y correo), al pie de la presentación. */
  acciones: ReactNode;
}

export function SobreMi({ textos, acciones }: Props) {
  return (
    <section id="sobre-mi" className="seccion sobre">
      <div className="contenedor">
        <header className="seccion__cabeza">
          <h2 className="titular seccion__titulo">{textos.titulo}</h2>
        </header>

        <div className="sobre__cuerpo">
          <div className="sobre__nota">
            <p className="sobre__lema">{textos.lema}</p>
            {textos.presentacion.map((parrafo) => (
              <p key={parrafo} className="sobre__presentacion">
                {parrafo}
              </p>
            ))}
            <p className="sobre__firma">{textos.firma}</p>
          </div>

          <div className="sobre__ficha">
            <h3 className="sobre__subtitulo">{textos.datosTitulo}</h3>
            <dl className="sobre__datos">
              {textos.datos.map((dato) => (
                <div key={dato.etiqueta} className="sobre__dato">
                  <dt>{dato.etiqueta}</dt>
                  <dd>
                    <strong>{dato.valor}</strong>
                    <span>{dato.detalle}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="sobre__acciones">{acciones}</div>
        </div>
      </div>
    </section>
  );
}
