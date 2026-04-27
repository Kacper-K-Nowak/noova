import { fileURLToPath, URL } from 'node:url';

import { defineConfig, type UserConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from 'vite-plugin-vuetify';
import * as packageJson from './package.json';

export default defineConfig(async ({ command, mode }): Promise<UserConfig> => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };

  const config: UserConfig = {
    define: {
      'import.meta.env.PACKAGE_VERSION': JSON.stringify(packageJson.version)
    },
    plugins: [
      vue({
        script: {
          defineModel: true
        }
      }),
      vuetify({
        autoImport: true
      })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    base: command === 'build' ? process.env.VITE_MODULE_URL : '',
    // https://github.com/vitejs/vite/issues/12676
    esbuild: {
      charset: 'ascii'
    },
    build: {
      outDir: process.env.VITE_DIST_DIR,
      sourcemap: true,
      target: 'esnext',
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks(id): string | undefined {
            if (id.includes('node_modules/vuetify')) {
              return 'vuetify';
            }

            if (id.includes('node_modules/vue') || id.includes('node_modules/@vue')) {
              return 'vue';
            }

            return undefined;
          }
        }
      }
    }
  };

  return config;
});
