/**
 * Sección de proyectos de la portada: dos fichas grandes con capturas reales
 * de sitios en producción y, debajo, el registro con el resto de los
 * destacados. Cada proyecto dice en qué estado está.
 */
import Link from "next/link";
import type { Dict } from "@/lib/i18n/types";
import { OTROS_DESTACADOS, PROYECTOS_PRINCIPALES, nombreProyecto } from "@/lib/proyectos/datos";
import type { Idioma, Proyecto } from "@/lib/proyectos/tipos";
import { EnlaceExterno, EtiquetaEstado, ImagenCaptura } from "@/components/sitio/proyecto";

type Textos = Dict["proyectos"];

// Ancho que ocupa cada captura en pantalla, para que el navegador elija qué
// versión descargar. Sale de .ficha y .ficha__capturas en diseno.css: fijo desde
// 78rem, en dos columnas desde 60rem y a lo ancho en pantallas más angostas.
const ANCHO_ESCRITORIO = "(min-width: 78rem) 536px, (min-width: 60rem) 43vw, 79vw";
const ANCHO_MOVIL = "(min-width: 78rem) 147px, (min-width: 60rem) 11.8vw, 21.5vw";

export function Proyectos({ idioma, textos }: { idioma: Idioma; textos: Textos }) {
  const [, , columnaEstado, columnaTamano] = textos.columnas;

  return (
    <section id="proyectos" className="seccion proyectos">
      <div className="contenedor">
        <header className="seccion__cabeza">
          <h2 className="titular seccion__titulo">{textos.titulo}</h2>
          <p className="seccion__entrada">{textos.entrada}</p>
        </header>

        {PROYECTOS_PRINCIPALES.map((proyecto) => (
          <Ficha key={proyecto.slug} proyecto={proyecto} idioma={idioma} textos={textos} />
        ))}

        <h3 className="proyectos__subtitulo">{textos.otros}</h3>
        <ul className="registro" role="list">
          {/* Los nombres de columna solo se ven en pantallas anchas; para
              lectores de pantalla cada celda lleva su propia etiqueta. */}
          <li className="registro__cabecera" aria-hidden="true">
            {textos.columnas.map((columna) => (
              <span key={columna}>{columna}</span>
            ))}
          </li>
          {OTROS_DESTACADOS.map((proyecto) => (
            <li key={proyecto.slug} className="registro__fila">
              <div className="registro__proyecto">
                <span className="registro__nombre">{nombreProyecto(proyecto, idioma)}</span>
                <span className="registro__rubro">{proyecto.rubro[idioma]}</span>
              </div>
              <div className="registro__resumen">
                <p>{proyecto.resumen[idioma]}</p>
                {proyecto.enlace && (
                  <EnlaceExterno href={proyecto.enlace.url} aviso={textos.seAbreAparte}>
                    {proyecto.enlace.texto[idioma]}
                  </EnlaceExterno>
                )}
              </div>
              <div className="registro__estado">
                <span className="solo-lectores">{columnaEstado}: </span>
                <EtiquetaEstado proyecto={proyecto} idioma={idioma} />
              </div>
              {proyecto.tamano && (
                <div className="registro__tamano">
                  <span className="solo-lectores">{columnaTamano}: </span>
                  {proyecto.tamano[idioma]}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Un proyecto en grande: capturas de escritorio y celular junto al texto y,
 * debajo, sus datos en una tabla breve.
 */
function Ficha({ proyecto, idioma, textos }: { proyecto: Proyecto; idioma: Idioma; textos: Textos }) {
  const { capturas, enlace, puntos, tamano, tecnologias } = proyecto;
  const caso = proyecto.caso?.[idioma];

  return (
    <article className="ficha">
      {capturas && (
        <div className="ficha__capturas">
          <ImagenCaptura
            className="ficha__escritorio"
            captura={capturas.escritorio}
            alt={capturas.alt[idioma]}
            anchoEnPantalla={ANCHO_ESCRITORIO}
          />
          {/* La misma página en celular: decorativa para lectores de pantalla */}
          <ImagenCaptura className="ficha__movil" captura={capturas.movil} alt="" anchoEnPantalla={ANCHO_MOVIL} />
        </div>
      )}

      <div className="ficha__texto">
        <h3 className="ficha__nombre">{nombreProyecto(proyecto, idioma)}</h3>
        <p className="ficha__tipo">{proyecto.tipo[idioma]}</p>
        <p className="ficha__resumen">{proyecto.resumen[idioma]}</p>

        {puntos && (
          <ul className="puntos ficha__puntos" role="list">
            {puntos.map((punto) => (
              <li key={punto.es}>{punto[idioma]}</li>
            ))}
          </ul>
        )}

        {(enlace || caso) && (
          <div className="ficha__enlaces">
            {enlace && (
              <EnlaceExterno href={enlace.url} aviso={textos.seAbreAparte}>
                {enlace.texto[idioma]}
              </EnlaceExterno>
            )}
            {caso && (
              <Link href={caso.href} className="enlace">
                {caso.texto}
              </Link>
            )}
          </div>
        )}
      </div>

      <dl className="ficha__datos">
        <div>
          <dt>{textos.estado}</dt>
          <dd>
            <EtiquetaEstado proyecto={proyecto} idioma={idioma} />
          </dd>
        </div>
        <div>
          <dt>{textos.rubro}</dt>
          <dd>{proyecto.rubro[idioma]}</dd>
        </div>
        {tamano && (
          <div>
            <dt>{textos.tamano}</dt>
            <dd>{tamano[idioma]}</dd>
          </div>
        )}
        {tecnologias && (
          <div>
            <dt>{textos.hechoCon}</dt>
            <dd>{tecnologias.join(", ")}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}
