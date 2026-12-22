import type { Metadata } from "next";
import { CasoDeEstudio } from "@/components/caso/caso-de-estudio";
import { CASO_DOMOS, PROYECTO_DOMOS, RUTAS_CASO_DOMOS, metadatosCasoDomos } from "@/lib/casos/domos-el-tabo";
import { en } from "@/lib/i18n/en";

export const metadata: Metadata = metadatosCasoDomos("en");

/** Caso de estudio de Domos El Tabo, en inglés. */
export default function CaseStudyDomosElTabo() {
  return (
    <CasoDeEstudio dict={en} idioma="en" textos={CASO_DOMOS.en} proyecto={PROYECTO_DOMOS} rutas={RUTAS_CASO_DOMOS} />
  );
}
