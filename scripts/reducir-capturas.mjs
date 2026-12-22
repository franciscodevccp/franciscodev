/**
 * Genera las versiones reducidas de las capturas de los proyectos.
 *
 * Cada captura de public/proyectos (`nombre-escritorio.webp`, `nombre-movil.webp`)
 * va acompañada de copias más chicas con el ancho en el nombre
 * (`nombre-escritorio-640.webp`). El sitio las ofrece al navegador para que un
 * celular no descargue la imagen de escritorio; los anchos deben coincidir con
 * `reducidas` en lib/proyectos/datos.ts.
 *
 * Uso, después de agregar o cambiar una captura:
 *   node scripts/reducir-capturas.mjs            crea las que faltan
 *   node scripts/reducir-capturas.mjs --forzar   las vuelve a crear todas
 */
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const CARPETA = path.resolve("public/proyectos");
const ANCHOS = { escritorio: [640, 960, 1280], movil: [160, 320] };
const CALIDAD = 82;
const forzar = process.argv.includes("--forzar");

const existe = (ruta) => stat(ruta).then(() => true, () => false);

for (const archivo of (await readdir(CARPETA)).sort()) {
  const partes = archivo.match(/^(.+-(escritorio|movil))\.webp$/);
  if (!partes) continue;
  const [, base, tipo] = partes;

  for (const ancho of ANCHOS[tipo]) {
    const destino = path.join(CARPETA, `${base}-${ancho}.webp`);
    if (!forzar && (await existe(destino))) continue;
    const { size } = await sharp(path.join(CARPETA, archivo))
      .resize({ width: ancho })
      .webp({ quality: CALIDAD })
      .toFile(destino);
    console.log(`${path.basename(destino)}  ${Math.round(size / 1024)} KB`);
  }
}
