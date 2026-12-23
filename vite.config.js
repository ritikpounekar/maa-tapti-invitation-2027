import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`        -> dist/        (host karne ke liye: Netlify / Vercel)
// `npm run build:single` -> dist-single/ (ek hi HTML file, double-click se khulti hai)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), mode === 'single' && viteSingleFile()],
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist' },
}));
