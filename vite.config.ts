import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'], // Mantive sua exclusão para lucide-react
  },
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
    preprocessorOptions: {
      css: {
        additionalData: `
          @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Roboto+Condensed:wght@400;500;700&display=swap');
          @import url('https://fonts.cdnfonts.com/css/lean-forward');
          @import url('https://fonts.cdnfonts.com/css/aquino');
        `,
      },
    },
  },
});
