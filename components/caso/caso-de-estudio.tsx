/**
 * Página de un caso de estudio. Es la ficha del proyecto en grande: arriba, de
 * qué se trata y las capturas del sitio; después el problema, la solución,
 * cómo se construyó y qué cambió. La misma para los dos idiomas.
 *
 * La barra superior y el pie son los de la portada. Como las secciones del
 * menú viven en la portada, desde aquí sus enlaces llevan a ella.
 */
import Link from "next/link";
import type { Dict } from "@/lib/i18n/types";
import { enlaceWhatsApp } from "@/lib/contacto";
import type { TextosCaso } from "@/lib/casos/tipos";
import type { Idioma, Proyecto } from "@/lib/proyectos/tipos";
import { Encabezado } from "@/components/sitio/encabezado";
import { EnlaceCorreo } from "@/components/sitio/enlace-correo";
import { IconoWhatsApp } from "@/components/sitio/icono-whatsapp";
import { Pie } from "@/components/sitio/pie";
import { EnlaceExterno, EtiquetaEstado, ImagenCaptura } from "@/components/sitio/proyecto";

// Ancho que ocupa cada captura en pantalla, medido, para que el navegador
// elija qué versión descargar. Depende de .caso-portada__rejilla y
// .ficha__capturas en diseno.css: fijo desde 78rem, en dos columnas desde
// 60rem y a lo ancho en pantallas más angostas. Si cambian, hay que volver a medir.
const ANCHO_ESCRITORIO = "(min-width: 78rem) 424px, (min-width: 60rem) 34vw, 79vw";
const ANCHO_MOVIL = "(min-width: 78rem) 116px, (min-width: 60rem) 9.3vw, 21.5vw";

interface Props {
  dict: Dict;
  idioma: Idioma;
  textos: TextosCaso;
  /** La ficha del proyecto: estado, capturas, tamaño, tecnologías y enlace al sitio. */
  proyecto: Proyecto;
  /** Dirección de este caso en cada idioma, para el cambio de idioma de la barra. */
  rutas: Record<Idioma, string>;
}

export function CasoDeEstudio({ dict, idioma, textos, proyecto, rutas }: Props) {
  const inicio = idioma === "en" ? "/en" : "/";
  const enPortada = (ancla: string) => `${inicio}#${ancla}`;

  const whatsappContacto = enlaceWhatsApp(dict.wa.contact);
  // Quien escribe desde aquí ya dice de qué caso viene
  const whatsappAsesoria = enlaceWhatsApp(textos.whatsapp);
  const correo = { asunto: dict.email.subject, cuerpo: dict.email.body };

  const secciones = [
    { texto: dict.nav.proyectos, href: enPortada("proyectos") },
    { texto: dict.nav.servicios, href: enPortada("servicios") },
    { texto: dict.nav.proceso, href: enPortada("proceso") },
    { texto: dict.nav.sobreMi, href: enPortada("sobre-mi") },
  ];

  const { capturas, enlace, tamano, tecnologias } = proyecto;
  const { datos, problema, solucion, construccion, resultados } = textos;

  const enlaceAlSitio = enlace && (
    <EnlaceExterno href={enlace.url} aviso={dict.proyectos.seAbreAparte}>
      {enlace.texto[idioma]}
    </EnlaceExterno>
  );

  return (
    <>
      <a href="#contenido" className="saltar">
        {dict.nav.saltar}
      </a>

      <Encabezado
        idioma={idioma}
        inicio={inicio}
        enlaces={secciones}
        cta={dict.nav.cta}
        hrefWhatsApp={whatsappContacto}
        etiquetaNav={dict.nav.etiqueta}
        etiquetaIdiomas={dict.nav.idiomas}
        rutasIdioma={rutas}
      />

      <main id="contenido" tabIndex={-1} className="overflow-x-clip">
        <article className="caso">
          <header className="caso-portada">
            <div className="contenedor">
              <div className="caso-portada__rejilla">
                <div>
                  <EtiquetaEstado proyecto={proyecto} idioma={idioma} />
                  <h1 className="titular caso-portada__titulo">
                    <span>{textos.titulo.cliente}</span> <span>{textos.titulo.logro}</span>
                  </h1>
                  <p className="caso-portada__entrada">{textos.entrada}</p>
                  {enlaceAlSitio && <div className="caso__enlaces">{enlaceAlSitio}</div>}
                </div>

                {capturas && (
                  <div className="ficha__capturas">
                    <ImagenCaptura
                      className="ficha__escritorio"
                      captura={capturas.escritorio}
                      alt={capturas.alt[idioma]}
                      anchoEnPantalla={ANCHO_ESCRITORIO}
                      prioritaria
                    />
                    {/* La misma página en celular: decorativa para lectores de pantalla */}
                    <ImagenCaptura
                      className="ficha__movil"
                      captura={capturas.movil}
                      alt=""
                      anchoEnPantalla={ANCHO_MOVIL}
                      prioritaria
                    />
                  </div>
                )}
              </div>

              <dl className="caso__datos">
                <div>
                  <dt>{datos.cliente.etiqueta}</dt>
                  <dd>{datos.cliente.valor}</dd>
                </div>
                <div>
                  <dt>{datos.audiencia.etiqueta}</dt>
                  <dd>
                    <a href={datos.audiencia.href} target="_blank" rel="noopener noreferrer" className="enlace">
                      {datos.audiencia.cuenta}
                      <span className="solo-lectores"> ({dict.proyectos.seAbreAparte})</span>
                    </a>
                    , {datos.audiencia.valor}
                  </dd>
                </div>
                <div>
                  <dt>{datos.alcance.etiqueta}</dt>
                  <dd>{datos.alcance.valor}</dd>
                </div>
                {tamano && (
                  <div>
                    <dt>{dict.proyectos.tamano}</dt>
                    <dd>{tamano[idioma]}</dd>
                  </div>
                )}
                {tecnologias && (
                  <div>
                    <dt>{dict.proyectos.hechoCon}</dt>
                    <dd>{tecnologias.join(", ")}</dd>
                  </div>
                )}
                <div>
                  <dt>{datos.modalidad.etiqueta}</dt>
                  <dd>{datos.modalidad.valor}</dd>
                </div>
              </dl>
            </div>
          </header>

          <section className="seccion">
            <div className="contenedor">
              <h2 className="titular seccion__titulo">{problema.titulo}</h2>
              <div className="caso__problema">
                <p className="caso__mano">{problema.mano}</p>
                <div>
                  <p className="caso__texto">{problema.entrada}</p>
                  <ul className="puntos caso__puntos" role="list">
                    {problema.puntos.map((punto) => (
                      <li key={punto}>{punto}</li>
                    ))}
                  </ul>
                  <p className="caso__cierre">{problema.cierre}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="seccion">
            <div className="contenedor">
              <header className="seccion__cabeza">
                <h2 className="titular seccion__titulo">{solucion.titulo}</h2>
                <p className="seccion__entrada">{solucion.entrada}</p>
              </header>
              {/* Son tres partes de un mismo sistema, no pasos: van sin número */}
              <ul className="caso__piezas" role="list">
                {solucion.piezas.map((pieza) => (
                  <li key={pieza.nombre} className="caso__pieza">
                    <h3>{pieza.nombre}</h3>
                    <p>{pieza.descripcion}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="seccion">
            <div className="contenedor">
              <header className="seccion__cabeza">
                <h2 className="titular seccion__titulo">{construccion.titulo}</h2>
                <p className="seccion__entrada">{construccion.entrada}</p>
              </header>
              {/* Las mismas cuatro etapas de la portada, con lo que pasó en este
                  proyecto. El número y la línea que las une son decorativos. */}
              <ol className="pasos" role="list">
                {dict.proceso.pasos.map((paso, i) => (
                  <li key={paso.titulo} className="paso">
                    <span className="paso__numero" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="paso__tramo" aria-hidden="true" />
                    <h3 className="paso__titulo">{paso.titulo}</h3>
                    {paso.sinCosto && <span className="estado estado--sin-costo">{dict.proceso.sinCosto}</span>}
                    <p className="paso__descripcion">{construccion.etapas[i]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="seccion">
            <div className="contenedor">
              <header className="seccion__cabeza">
                <h2 className="titular seccion__titulo">{resultados.titulo}</h2>
                <p className="seccion__entrada">{resultados.entrada}</p>
              </header>
              <dl className="caso__resultados">
                {resultados.filas.map((fila) => (
                  <div key={fila.resultado} className="caso__resultado">
                    <dt>{fila.resultado}</dt>
                    <dd>{fila.detalle}</dd>
                  </div>
                ))}
              </dl>
              <div className="caso__enlaces">
                {enlaceAlSitio}
                <Link href={enPortada("proyectos")} className="enlace">
                  {textos.masProyectos}
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>

      <Pie
        textos={{ ...dict.pie, cierre: { ...dict.pie.cierre, ...textos.cierre } }}
        inicio={inicio}
        acciones={
          <>
            <a href={whatsappAsesoria} target="_blank" rel="noopener noreferrer" className="boton">
              <IconoWhatsApp size={20} />
              {dict.hero.ctaPrimary}
            </a>
            <EnlaceCorreo {...correo} className="enlace">
              {dict.pie.cierre.correo}
            </EnlaceCorreo>
          </>
        }
        enlaces={[
          ...secciones,
          { texto: dict.tecnologias.titulo, href: enPortada("tecnologias") },
          { texto: dict.preguntas.titulo, href: enPortada("preguntas") },
        ]}
        hrefWhatsApp={whatsappContacto}
        correo={correo}
        aviso={dict.proyectos.seAbreAparte}
      />
    </>
  );
}
