/**
 * Tipografías del sitio, compartidas por los dos layouts raíz (es y en).
 * next/font las descarga al compilar y las sirve desde el propio dominio.
 */
import { Archivo, Mynerve } from "next/font/google";

// Archivo: una sola familia variable (peso y ancho). El ancho expandido es la
// voz de los títulos; el ancho normal, la del texto y la interfaz.
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--fuente-archivo",
  display: "swap",
});

// Mynerve: letra manuscrita, la voz de lo manual: los papeles de la mesa,
// la primera línea del titular, las frases "hoy" de Servicios y la firma.
// Nunca en la interfaz.
//
// Donde se usa (diseno.css) va siempre con `font-variant-ligatures:
// no-contextual`. La letra trae variantes automáticas que cambian la forma de
// algunas letras según sus vecinas, y con ellas varias "n" se leen como "m"
// ("Cabin" se leía "Cabim"; "transferencia", "transferemcia").
export const mynerve = Mynerve({
  weight: "400",
  subsets: ["latin"],
  variable: "--fuente-mano",
  display: "swap",
});

/** Clases que publican las variables CSS de ambas familias en <html>. */
export const clasesFuentes = `${archivo.variable} ${mynerve.variable}`;
