/**
 * Sección de proceso: las cuatro etapas de un proyecto, en orden. Marca
 * cuáles no tienen costo y qué recibe el cliente al terminar cada una.
 */
import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n/types";

interface Props {
  textos: Dict["proceso"];
  /** La acción principal del sitio (agendar la asesoría), al pie de las etapas. */
  acciones: ReactNode;
}

export function Proceso({ textos, acciones }: Props) {
  return (
    <section id="proceso" className="seccion proceso">
      <div className="contenedor">
        <header className="seccion__cabeza">
          <h2 className="titular seccion__titulo">{textos.titulo}</h2>
          <p className="seccion__entrada">{textos.entrada}</p>
        </header>

        {/* Lista ordenada: el número lo anuncia la propia lista, por eso el
            número dibujado y la línea que une las etapas son decorativos. */}
        <ol className="pasos" role="list">
          {textos.pasos.map((paso, i) => (
            <li key={paso.titulo} className="paso">
              <span className="paso__numero" aria-hidden="true">
                {i + 1}
              </span>
              <span className="paso__tramo" aria-hidden="true" />
              <h3 className="paso__titulo">{paso.titulo}</h3>
              {paso.sinCosto && <span className="estado estado--sin-costo">{textos.sinCosto}</span>}
              <p className="paso__descripcion">{paso.descripcion}</p>
              <p className="paso__recibes">
                <span>{textos.recibes}</span> {paso.recibes}
              </p>
            </li>
          ))}
        </ol>

        <div className="proceso__cierre">{acciones}</div>
      </div>
    </section>
  );
}
