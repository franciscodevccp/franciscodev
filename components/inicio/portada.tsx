/**
 * Portada. Dos bloques: el texto (titular, bajada y acciones) y la mesa. En
 * pantallas anchas van lado a lado; en angostas, uno sobre el otro.
 *
 * El titular tiene dos voces, igual que la mesa: la primera línea ("el caos
 * manual") va escrita a mano y la segunda ("el control digital"), en la letra
 * del sistema. Sus tamaños se calculan sobre el ancho de la columna (unidades
 * de contenedor), no sobre la ventana.
 */
import type { CSSProperties, ReactNode } from "react";

export function Portada({
  lineas,
  ajusteTitular,
  ajusteTitularMovil,
  ajusteMano,
  entrada,
  acciones,
  promesa,
  mesa,
}: {
  /** Las dos líneas del titular (manual y digital), cada una partida en dos trozos. */
  lineas: [[string, string], [string, string]];
  /** Tamaño en cqw con el que la línea digital llena la columna, en una línea. */
  ajusteTitular: number;
  /** Lo mismo en celular, donde la línea digital va en dos. */
  ajusteTitularMovil: number;
  /** Tamaño en cqw con el que la línea manuscrita llenaría la columna. */
  ajusteMano: number;
  entrada: string;
  /** Botón principal y enlaces secundarios. */
  acciones: ReactNode;
  /** Lo que la persona recibe sin pagar; acompaña al botón. */
  promesa: string;
  /** La pieza de los papeles que se ordenan. */
  mesa: ReactNode;
}) {
  const medidas = {
    "--ajuste-titular": ajusteTitular,
    "--ajuste-titular-movil": ajusteTitularMovil,
    "--ajuste-mano": ajusteMano,
  } as CSSProperties;
  const [manual, digital] = lineas;

  return (
    <section className="portada">
      <div className="contenedor portada__rejilla">
        <div className="portada__texto">
          <h1 className="titular portada__titular" style={medidas}>
            <span className="portada__linea portada__linea--mano">{manual.join(" ")}</span>{" "}
            <span className="portada__linea portada__linea--sistema">
              <span>{digital[0]}</span> <span>{digital[1]}</span>
            </span>
          </h1>
          <p className="portada__entrada">{entrada}</p>
          <div className="portada__acciones">{acciones}</div>
          <p className="portada__promesa">{promesa}</p>
        </div>
        {mesa}
      </div>
    </section>
  );
}
