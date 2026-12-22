"use client";

/**
 * Enlace para escribir por correo, con el asunto y el cuerpo ya puestos.
 *
 * Es un componente de cliente a propósito: así la dirección no viaja escrita
 * dentro de los datos que Next deja en el HTML de cada página, donde la
 * encontraría cualquier programa que junte correos para mandar publicidad.
 * Queda solo en el enlace, que en franciscodev.cl Cloudflare entrega cifrado
 * (su protección de correos) y devuelve a su forma normal al abrir la página.
 */
import type { ReactNode } from "react";
import { enlaceCorreo } from "@/lib/contacto";

interface Props {
  asunto: string;
  cuerpo: string;
  className?: string;
  children: ReactNode;
}

export function EnlaceCorreo({ asunto, cuerpo, className, children }: Props) {
  return (
    <a href={enlaceCorreo(asunto, cuerpo)} className={className}>
      {children}
    </a>
  );
}
