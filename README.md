# Finca La Esperanza · sitio web

Sitio hecho con [Astro](https://astro.build) para Finca La Esperanza y Zongolica Tours La Esperanza.

## Comandos

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la carpeta dist/ lista para subir
```

## Dónde editar

- **Teléfono, correo, dirección, tours y preguntas frecuentes:** `src/data/site.ts`
- **Fecha de actualización:** `ACTUALIZADO` en `src/data/site.ts`. Cámbiala cuando edites precios: sale en las páginas y en el sitemap.
- **Guía de Zongolica (planes, clima, qué llevar):** `src/data/guia.ts`
- **Datos para Google y asistentes de IA:** `src/data/schema.ts` y `src/data/texto.ts` (se llenan solos con los datos de `site.ts`)
- **Imágenes al compartir:** `public/og/` (1200 × 630, una por página)
- **Fotos:** `src/assets/fotos/` (los originales siguen en `imagenes/`)
- **Colores y tipografía:** `src/styles/global.css`
- **Secciones de la página:** `src/components/`
- **Dominio final (para las etiquetas al compartir):** `astro.config.mjs` → `site`

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio, con el calculador de viaje |
| `/tours/` y `/tours/<ruta>/` | Comparativo y una página por tour |
| `/cabanas/` y `/cabanas/<nombre>/` | Comparativo y una página por cabaña |
| `/como-llegar/` | Rutas, traslado y transporte público |
| `/que-hacer-en-zongolica/` | Guía con planes de uno a tres días |
| `/preguntas-frecuentes/` | Todas las preguntas |
| `/llms.txt`, `/llms-full.txt`, `/catalogo.json`, `*.md` | Los mismos datos en texto, para asistentes de IA |

## Publicar y cambiar de dominio

1. Dominio principal: `fincalaesperanza.com.mx` (está en `astro.config.mjs` y en `contacto.web` de `src/data/site.ts`).
2. Activa el SSL del dominio en hPanel antes de publicar: `public/.htaccess` manda todo a `https://` sin `www`.
3. Sube el contenido de `dist/` a `public_html`, incluido el archivo oculto `.htaccess`.
4. En el dominio anterior (`toursyhospedajeszongolica.com`) activa el SSL y pon solo `hosting/dominio-anterior/.htaccess`. No lo dejes vencer: así se conserva lo que ya estaba en buscadores.
