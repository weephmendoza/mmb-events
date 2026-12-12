// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Used for canonical + Open Graph URLs. Change it if the domain differs.
  site: 'https://www.mmb-events.com',
  build: { inlineStylesheets: 'auto' },
});
