import type { MetadataRoute } from "next";
import { RUTAS_CASO_DOMOS } from "@/lib/casos/domos-el-tabo";
import { URL_SITIO } from "@/lib/contacto";

// Requerido para output: export
export const dynamic = "force-static";

/**
 * Fecha del último cambio de contenido de cada página. Se actualiza a mano al
 * publicar un cambio que se note: una fecha que se mueve sola en cada
 * compilación le enseña a Google a no hacerle caso.
 */
const ULTIMO_CAMBIO = {
  portada: "2026-12-22",
  casoDomos: "2026-12-22",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: URL_SITIO,
      lastModified: ULTIMO_CAMBIO.portada,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${URL_SITIO}/en`,
      lastModified: ULTIMO_CAMBIO.portada,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${URL_SITIO}${RUTAS_CASO_DOMOS.es}`,
      lastModified: ULTIMO_CAMBIO.casoDomos,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${URL_SITIO}${RUTAS_CASO_DOMOS.en}`,
      lastModified: ULTIMO_CAMBIO.casoDomos,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
