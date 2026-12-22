# franciscodev.cl

Sitio de Francisco Dev: software a medida para negocios, trabajo remoto desde Chile. Está publicado en [franciscodev.cl](https://franciscodev.cl).

## Con qué está hecho

- Next.js 16 (App Router) exportado como sitio estático, con React 19 y TypeScript.
- CSS propio en `app/diseno.css`; de Tailwind solo se usa la hoja de base.
- Español en `/` e inglés en `/en`: los mismos componentes con un diccionario por idioma.

## Para trabajar en él

Hace falta Node 20.9 o superior y pnpm.

```bash
pnpm install
pnpm dev      # servidor local en http://localhost:3000
pnpm lint     # revisa el código
pnpm build    # deja el sitio listo en out/
```

## Publicación

Cloudflare Pages construye y publica la rama `main` en franciscodev.cl. Cualquier otra rama genera una dirección de prueba, que no aparece en los buscadores.

La estructura del proyecto, las reglas de diseño y las convenciones están en [instrucciones.md](instrucciones.md).
