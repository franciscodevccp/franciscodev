"use client";

/**
 * La "mesa" de la portada: cinco pendientes de un negocio, primero como papeles
 * sueltos (una nota, una planilla, un mensaje, un comprobante y una agenda) y
 * después como cinco filas de un mismo sistema.
 *
 * La mesa parte desordenada y se queda así: la solución no se muestra sola.
 * Quien visita la página la ordena con el botón "Digital", y puede volver.
 *
 * Cada papel es un solo elemento con dos caras. Al cambiar de vista, el
 * elemento viaja de su lugar en la mesa a su fila y las caras se relevan; todo
 * el movimiento es CSS (ver "Mesa" en app/diseno.css). Aquí solo se decide qué
 * vista se muestra.
 */
import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import {
  Banknote,
  Bell,
  CalendarCheck,
  Check,
  TrendingUp,
} from "lucide-react";
import { IconoWhatsApp } from "@/components/sitio/icono-whatsapp";
import type { Dict } from "@/lib/i18n/types";

type Vista = "manual" | "digital";
type TextosMesa = Dict["hero"]["mesa"];
type TextosFila = TextosMesa["nota"]["fila"];

export function Mesa({ textos }: { textos: TextosMesa }) {
  // Parte en "manual" y solo cambia cuando la persona lo pide.
  const [vista, setVista] = useState<Vista>("manual");

  return (
    <figure className="mesa" data-vista={vista} aria-label={textos.etiqueta}>
      <ul className="mesa__tablero" role="list">
        <li className="mesa__cabecera" aria-hidden="true">
          <span>{textos.columnas[0]}</span>
          <span>{textos.columnas[1]}</span>
          <span>{textos.columnas[2]}</span>
        </li>

        <Papel tipo="nota" fila={textos.nota.fila} icono={<Bell size={16} aria-hidden="true" />}>
          <p>{textos.nota.texto}</p>
        </Papel>

        <Papel tipo="planilla" fila={textos.planilla.fila} icono={<TrendingUp size={16} aria-hidden="true" />}>
          <div className="planilla__archivo">{textos.planilla.archivo}</div>
          <div className="planilla__celdas">
            <span className="planilla__titulo">{textos.planilla.columnas[0]}</span>
            <span className="planilla__titulo">{textos.planilla.columnas[1]}</span>
            {textos.planilla.filas.map(([mes, monto]) => (
              <Fragment key={mes}>
                <span>{mes}</span>
                <span>{monto}</span>
              </Fragment>
            ))}
            <span>{textos.planilla.ultimoMes}</span>
            <span className="planilla__error">{textos.planilla.error}</span>
          </div>
        </Papel>

        <Papel tipo="mensaje" fila={textos.mensaje.fila} icono={<IconoWhatsApp size={16} />}>
          <div className="mensaje__arriba">
            <span className="mensaje__app">
              <IconoWhatsApp />
            </span>
            <b>{textos.mensaje.titulo}</b>
            <span className="mensaje__hora">{textos.mensaje.hace}</span>
          </div>
          <p>{textos.mensaje.texto}</p>
          <span className="mensaje__pendiente">{textos.mensaje.pendiente}</span>
        </Papel>

        <Papel tipo="comprobante" fila={textos.comprobante.fila} icono={<Banknote size={16} aria-hidden="true" />}>
          <b>{textos.comprobante.titulo}</b>
          <span>{textos.comprobante.detalle}</span>
          <span>{textos.comprobante.fecha}</span>
          <span className="comprobante__monto">{textos.comprobante.monto}</span>
          <span>{textos.comprobante.origen}</span>
          <span className="comprobante__apunte">{textos.comprobante.apunte}</span>
        </Papel>

        <Papel tipo="agenda" fila={textos.agenda.fila} icono={<CalendarCheck size={16} aria-hidden="true" />}>
          <div className="agenda__dia">{textos.agenda.dia}</div>
          <p>{textos.agenda.linea}</p>
          <p className="agenda__choque">{textos.agenda.choque}</p>
        </Papel>
      </ul>

      <div className="mesa__vistas" role="group" aria-label={textos.cambiar}>
        <button type="button" aria-pressed={vista === "manual"} onClick={() => setVista("manual")}>
          {textos.manual}
        </button>
        <button type="button" aria-pressed={vista === "digital"} onClick={() => setVista("digital")}>
          {textos.digital}
        </button>
      </div>

      <figcaption className="mesa__pie">
        {vista === "manual" ? textos.pieManual : textos.pieDigital}
      </figcaption>
    </figure>
  );
}

/**
 * Un pendiente con sus dos caras: el papel (children) y la fila del sistema.
 * La cara que no corresponde a la vista queda oculta también para lectores de
 * pantalla (visibility en CSS).
 */
function Papel({
  tipo,
  fila,
  icono,
  children,
}: {
  tipo: "nota" | "planilla" | "mensaje" | "comprobante" | "agenda";
  fila: TextosFila;
  icono: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className={`papel papel--${tipo}`}>
      <div className="papel__recorte">
        <div className={`papel__cara papel__manual ${tipo}`}>{children}</div>
        <div className="papel__cara papel__digital">
          <span className="fila__tipo">
            {icono}
            {fila.tipo}
          </span>
          <span className="fila__detalle">{fila.detalle}</span>
          <span className="fila__estado">
            <Check size={14} strokeWidth={3} aria-hidden="true" />
            {fila.estado}
          </span>
        </div>
      </div>
    </li>
  );
}
