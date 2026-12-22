import type { Metadata } from "next";
import { CasoDeEstudio } from "@/components/caso/caso-de-estudio";
import { CASO_DOMOS, PROYECTO_DOMOS, RUTAS_CASO_DOMOS, metadatosCasoDomos } from "@/lib/casos/domos-el-tabo";
import { es } from "@/lib/i18n/es";

export const metadata: Metadata = metadatosCasoDomos("es");

/** Caso de estudio de Domos El Tabo, en español. */
export default function CasoDomosElTabo() {
  return (
    <CasoDeEstudio dict={es} idioma="es" textos={CASO_DOMOS.es} proyecto={PROYECTO_DOMOS} rutas={RUTAS_CASO_DOMOS} />
  );
}
