import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (command === 'build' && (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_PUBLISHABLE_KEY)) {
    throw new Error('Defina VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY antes de gerar o site.');
  }

  return {
    build: {
      rollupOptions: {
        input: {
          home: resolve(process.cwd(), 'index.html'),
          product: resolve(process.cwd(), 'produto.html'),
          order: resolve(process.cwd(), 'pedido.html'),
          admin: resolve(process.cwd(), 'admin/index.html'),
        },
      },
    },
  };
});
