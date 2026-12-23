// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Dominio registrado en el perfil de Google de la finca. Se usa en canonical, sitemap y datos estructurados.
export default defineConfig({
  integrations: [react()],
  site: 'https://toursyhospedajeszongolica.com',
});
