/**
 * Bloque de tecnologías. En vez de una fila de logos, una tabla: qué parte
 * del sistema es, para qué sirve y con qué herramientas se hace.
 */
import type { Dict } from "@/lib/i18n/types";
import { CAPAS } from "@/lib/tecnologias";

export function Tecnologias({ textos }: { textos: Dict["tecnologias"] }) {
  const [, columnaParaQue, columnaHerramientas] = textos.columnas;

  return (
    <section id="tecnologias" className="seccion tecnologias">
      <div className="contenedor">
        <header className="seccion__cabeza">
          <h2 className="titular seccion__titulo">{textos.titulo}</h2>
          <p className="seccion__entrada">{textos.entrada}</p>
        </header>

        <ul className="capas" role="list">
          {/* Los nombres de columna solo se ven en pantallas anchas; para
              lectores de pantalla cada celda lleva su propia etiqueta. */}
          <li className="capas__cabecera" aria-hidden="true">
            {textos.columnas.map((columna) => (
              <span key={columna}>{columna}</span>
            ))}
          </li>
          {CAPAS.map((capa) => {
            const fila = textos.filas[capa.clave];
            return (
              <li key={capa.clave} className="capa">
                <h3 className="capa__parte">{fila.parte}</h3>
                <p className="capa__para-que">
                  <span className="solo-lectores">{columnaParaQue}: </span>
                  {fila.paraQue}
                </p>
                <div className="capa__herramientas">
                  <span className="solo-lectores">{columnaHerramientas}: </span>
                  <ul role="list">
                    {capa.herramientas.map((herramienta) => (
                      <li key={herramienta}>{herramienta}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
