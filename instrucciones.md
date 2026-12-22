# Instrucciones del proyecto: sitio de Francisco Dev

## 1. Qué es
Portafolio y sitio de servicios de Francisco Dev: software a medida para negocios, trabajo remoto desde Chile.
**Objetivo:** que el dueño de un negocio entienda qué construyo, vea proyectos reales y me escriba por WhatsApp.

## 2. Stack
* **Framework:** Next.js 16 (App Router), exportado como sitio estático (`output: "export"`).
* **Lenguaje:** TypeScript, React 19. Paquetes con pnpm.
* **Estilos:** CSS propio en `app/diseno.css`. De Tailwind solo se usa su hoja de base (`app/globals.css`); no se escriben clases de utilidad en los componentes.
* **Íconos:** Lucide React. El de WhatsApp es el original (`components/sitio/icono-whatsapp.tsx`).
* **Publicación:** Cloudflare Pages construye y publica la rama `main` en franciscodev.cl. Las demás ramas generan una dirección de prueba.
* **Lo que cambia en el dominio real:** en franciscodev.cl Cloudflare cifra los enlaces de correo y agrega su script para descifrarlos, antepone su bloque al `robots.txt` y suma la analítica web. Nada de eso pasa en la dirección de prueba, así que un cambio que toque el correo, los scripts o la política de contenido se revisa también en producción.
* **Archivos que se quitan:** Cloudflare Pages sigue entregando cerca de una semana, en su dirección directa, los archivos de publicaciones anteriores. Si uno tiene que dejar de responder de inmediato, se agrega a `public/_redirects` y, ya publicado, se vacía la caché del dominio en el panel.

## 3. Estructura
* `app/(es)` y `app/(en)`: un layout raíz por idioma (cambian `lang`, los metadatos y los datos estructurados).
* Páginas: `/`, `/en`, `/casos/domos-el-tabo`, `/en/case-study/domos-el-tabo` y la 404 (`app/global-not-found.tsx`).
* `components/landing.tsx` arma la portada con las secciones de `components/inicio/`. `components/caso/` es la página de un caso de estudio. `components/sitio/` tiene lo compartido: barra superior, pie y piezas de proyecto.
* Textos: `lib/i18n/es.tsx` y `lib/i18n/en.tsx`, con el mismo tipo (`Dict`). Los componentes son los mismos para ambos idiomas.
* Proyectos: `lib/proyectos/datos.ts`. Casos de estudio: `lib/casos/`. Datos de contacto: `lib/contacto.ts`.
* Los enlaces de correo se escriben con `components/sitio/enlace-correo.tsx` y no con un `<a href="mailto:">` directo: así la dirección no queda escrita en los datos del HTML.
* `public/_headers`: encabezados que Cloudflare Pages agrega (seguridad y caché).
* `public/_redirects`: direcciones del sitio anterior que se mandan al inicio. Una redirección le gana a un archivo con el mismo nombre.

## 4. Reglas de diseño
* **Dos voces.** Lo manual va escrito a mano (Mynerve, azul de lápiz `#1b3a9c`); lo digital, en Archivo. La letra manuscrita se usa solo en frases cortas y nunca en la interfaz.
* **Colores** (variables en `:root`): tinta, azul, niebla, línea, gris y el amarillo de nota adhesiva, reservado para la acción principal.
* **Títulos** en Archivo expandida (`.titular`). Todo el texto va en frases, sin mayúsculas sostenidas.
* **Motivo:** la esquina cortada (botón, números del proceso, pie). Las tablas llevan cabecera sobre niebla y una regla superior de 2 px.
* **No usar:** degradados, brillos, imágenes generadas, animaciones de entrada al bajar por la página, etiquetas en mayúsculas sobre los títulos, cadenas unidas con "·" o rayas, flechas en el texto de los enlaces, tarjetas redondeadas con sombra.
* Los números solo marcan secuencias reales (las etapas del proceso).
* El sitio va sin foto ni retrato del autor.
* **Accesibilidad:** foco visible con teclado, movimiento reducido respetado, contraste AA.
* **Código:** clases en español con forma `bloque__parte--variante`, comentarios en español.
* **Textos:** primera persona, español neutro, frases directas.

## 5. Contenido
* Solo proyectos reales y con su estado real (en uso, entregado o demo). No se inventan cifras, clientes ni testimonios.
* Cada captura de `public/proyectos` tiene versiones reducidas para celular. Después de agregar o cambiar una: `node scripts/reducir-capturas.mjs`.

## 6. Comandos
* Correr servidor: `pnpm dev`
* Compilar el sitio (queda en `out/`): `pnpm build`
* Revisar el código: `pnpm lint`
