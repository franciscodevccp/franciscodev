/**
 * Preguntas frecuentes. Cada pregunta es un <details>: se abre y se cierra
 * sin JavaScript. Al lado (debajo, en celular) va la invitación a preguntar
 * otra cosa.
 */
import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n/types";

interface Props {
  textos: Dict["preguntas"];
  /** Enlaces para preguntar otra cosa (WhatsApp y correo). */
  acciones: ReactNode;
}

export function Preguntas({ textos, acciones }: Props) {
  return (
    <section id="preguntas" className="seccion preguntas">
      <div className="contenedor">
        <header className="seccion__cabeza">
          <h2 className="titular seccion__titulo">{textos.titulo}</h2>
          <p className="seccion__entrada">{textos.entrada}</p>
        </header>

        <div className="preguntas__cuerpo">
          <div className="preguntas__lista">
            {textos.items.map((item, indice) => (
              // La primera va abierta: deja a la vista que las respuestas están ahí
              <details key={item.pregunta} className="pregunta" open={indice === 0}>
                <summary>
                  <span className="pregunta__signo" aria-hidden="true" />
                  <h3 className="pregunta__titulo">{item.pregunta}</h3>
                </summary>
                <p className="pregunta__respuesta">{item.respuesta}</p>
              </details>
            ))}
          </div>

          <aside className="preguntas__otra">
            <h3 className="preguntas__otra-titulo">{textos.otra.titulo}</h3>
            <p>{textos.otra.texto}</p>
            <div className="preguntas__otra-acciones">{acciones}</div>
          </aside>
        </div>
      </div>
    </section>
  );
}
