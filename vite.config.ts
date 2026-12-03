import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {fileURLToPath, URL} from 'node:url';
import {routePaths} from './src/routes';

// Every screen has a static entry so direct links and refresh work on GitHub Pages.
function staticRoutes(): Plugin {
  return {
    name: 'static-screen-routes', enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') throw new Error('Missing built index.html');
      for (const route of Object.values(routePaths).filter(Boolean)) {
        this.emitFile({type: 'asset', fileName: `${route}/index.html`, source: index.source});
      }
      this.emitFile({type: 'asset', fileName: '404.html', source: index.source});
    },
  };
}
export default defineConfig({base:'/otzyvy-pro/',plugins:[react(),tailwindcss(),staticRoutes()],resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}}});
