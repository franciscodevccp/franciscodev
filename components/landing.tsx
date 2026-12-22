import type { Dict } from "@/lib/i18n/types";
import { enlaceCorreo, enlaceWhatsApp } from "@/lib/contacto";
import { Encabezado } from "@/components/sitio/encabezado";
import { IconoWhatsApp } from "@/components/sitio/icono-whatsapp";
import { Pie } from "@/components/sitio/pie";
import { Portada } from "@/components/inicio/portada";
import { Mesa } from "@/components/inicio/mesa";
import { Proyectos } from "@/components/inicio/proyectos";
import { Servicios } from "@/components/inicio/servicios";
import { Proceso } from "@/components/inicio/proceso";
import { SobreMi } from "@/components/inicio/sobre-mi";
import { Tecnologias } from "@/components/inicio/tecnologias";
import { Preguntas } from "@/components/inicio/preguntas";

/**
 * La portada del sitio. Es la misma para los dos idiomas: solo cambia el
 * diccionario. No guarda estado; lo único interactivo es la mesa.
 */
export default function Landing({ dict, lang }: { dict: Dict; lang: "es" | "en" }) {
  const inicio = lang === "en" ? "/en" : "/";

  // Enlaces a WhatsApp con el mensaje prellenado en el idioma de la página
  const whatsappAsesoria = enlaceWhatsApp(dict.wa.assessment);
  const whatsappContacto = enlaceWhatsApp(dict.wa.contact);
  // Uno por cada servicio
  const whatsappVenta = enlaceWhatsApp(dict.wa.sell);
  const whatsappOperacion = enlaceWhatsApp(dict.wa.ops);
  const whatsappSoftware = enlaceWhatsApp(dict.wa.software);

  // Contacto por correo, con el asunto y el cuerpo ya escritos
  const correoContacto = enlaceCorreo(dict.email.subject, dict.email.body);

  // Alternativa por correo junto al botón de WhatsApp (solo si el idioma la define: /en)
  const alternativaCorreo = dict.emailCta ? (
    <a href={correoContacto} className="enlace">
      {dict.emailCta}
    </a>
  ) : null;

  // La acción principal del sitio: va igual en la portada, al pie del proceso y en el cierre
  const botonAsesoria = (
    <a href={whatsappAsesoria} target="_blank" rel="noopener noreferrer" className="boton">
      <IconoWhatsApp size={20} />
      {dict.hero.ctaPrimary}
    </a>
  );

  // Enlace de texto a WhatsApp, para los lugares donde no va el botón
  const enlaceTextoWhatsApp = (texto: string) => (
    <a href={whatsappContacto} target="_blank" rel="noopener noreferrer" className="enlace enlace--whatsapp">
      <IconoWhatsApp size={18} />
      {texto}
      <span className="solo-lectores"> ({dict.proyectos.seAbreAparte})</span>
    </a>
  );

  // Las secciones de la barra superior; el pie suma las dos que no caben arriba
  const secciones = [
    { texto: dict.nav.proyectos, href: "#proyectos" },
    { texto: dict.nav.servicios, href: "#servicios" },
    { texto: dict.nav.proceso, href: "#proceso" },
    { texto: dict.nav.sobreMi, href: "#sobre-mi" },
  ];

  return (
    <>
      {/* Lo primero que encuentra quien navega con teclado: salta la barra superior */}
      <a href="#contenido" className="saltar">
        {dict.nav.saltar}
      </a>

      <Encabezado
        idioma={lang}
        inicio={inicio}
        enlaces={secciones}
        cta={dict.nav.cta}
        hrefWhatsApp={whatsappContacto}
        etiquetaNav={dict.nav.etiqueta}
        etiquetaIdiomas={dict.nav.idiomas}
      />

      <main id="contenido" tabIndex={-1} className="overflow-x-clip">
        <Portada
          lineas={dict.hero.lineas}
          ajusteTitular={dict.hero.ajusteTitular}
          ajusteTitularMovil={dict.hero.ajusteTitularMovil}
          ajusteMano={dict.hero.ajusteMano}
          entrada={dict.hero.entrada}
          promesa={dict.hero.promesa}
          mesa={<Mesa textos={dict.hero.mesa} />}
          acciones={
            <>
              {botonAsesoria}
              <a href="#proyectos" className="enlace">
                {dict.hero.verProyectos}
              </a>
              {alternativaCorreo}
            </>
          }
        />

        <Proyectos idioma={lang} textos={dict.proyectos} />

        <Servicios
          textos={dict.servicios}
          enlacesWhatsApp={[whatsappVenta, whatsappOperacion, whatsappSoftware]}
          aviso={dict.proyectos.seAbreAparte}
        />

        <Proceso
          textos={dict.proceso}
          acciones={
            <>
              {botonAsesoria}
              {alternativaCorreo}
            </>
          }
        />

        <SobreMi
          textos={dict.sobreMi}
          acciones={
            <>
              {enlaceTextoWhatsApp(dict.sobreMi.whatsapp)}
              <a href={correoContacto} className="enlace">
                {dict.sobreMi.correo}
              </a>
            </>
          }
        />

        <Tecnologias textos={dict.tecnologias} />

        <Preguntas
          textos={dict.preguntas}
          acciones={
            <>
              {enlaceTextoWhatsApp(dict.preguntas.otra.whatsapp)}
              <a href={correoContacto} className="enlace">
                {dict.preguntas.otra.correo}
              </a>
            </>
          }
        />
      </main>

      <Pie
        textos={dict.pie}
        inicio={inicio}
        acciones={
          <>
            {botonAsesoria}
            <a href={correoContacto} className="enlace">
              {dict.pie.cierre.correo}
            </a>
          </>
        }
        enlaces={[
          ...secciones,
          { texto: dict.tecnologias.titulo, href: "#tecnologias" },
          { texto: dict.preguntas.titulo, href: "#preguntas" },
        ]}
        hrefWhatsApp={whatsappContacto}
        hrefCorreo={correoContacto}
        aviso={dict.proyectos.seAbreAparte}
      />
    </>
  );
}
