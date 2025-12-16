import path from 'path';
import checker from 'vite-plugin-checker';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// ----------------------------------------------------------------------

const PORT = 3039;

export default defineConfig({
  plugins: [
    react(),
    checker({
      typescript: true,
      eslint: {
        useFlatConfig: true,
        lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"',
        dev: { logLevel: ['error'] },
      },
      overlay: {
        position: 'tl',
        initialIsOpen: false,
      },
    }),
  ],

  resolve: {
    alias: [
      { find: '@app', replacement: path.resolve(__dirname, './src') },
      // {
      //   find: '@',
      //   replacement: path.resolve(process.cwd(), './src'),
      // }
      
    ],
  },
  server: { port: PORT, watch: { usePolling: true }, host: true },
  preview: { port: PORT, host: true },
});
