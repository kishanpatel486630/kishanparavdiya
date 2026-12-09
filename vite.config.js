import { defineConfig } from 'vite';
export default defineConfig({
  build: { rollupOptions: { input: ['index.html', 'portfolio/index.html', 'contact/index.html', 'project/index.html'] } },
});
