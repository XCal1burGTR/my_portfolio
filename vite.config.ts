import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

// UI components are loaded at runtime from the deployed Xtremisx UI library (not bundled, not on npm).
const DEFAULT_REMOTE = 'https://xcal1burgtr.github.io/ui_library/remoteEntry.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    // GitHub Pages serves this project site from /my_portfolio/ (the deploy workflow sets BASE_PATH).
    base: env.BASE_PATH || '/',
    plugins: [
      react(),
      federation({
        name: 'portfolio',
        remotes: {
          xtremisxUi: { type: 'module', name: 'xtremisxUi', entry: env.XTREMISX_URL || DEFAULT_REMOTE },
        },
        // One copy of React for the app and the remote, or hooks break.
        shared: {
          react: { singleton: true, requiredVersion: '>=18' },
          'react-dom': { singleton: true, requiredVersion: '>=18' },
          'react/jsx-runtime': { singleton: true, requiredVersion: '>=18' },
        },
        dts: false,
      }),
    ],
    server: { port: Number(env.PORT) || 5180, strictPort: true },
    build: { target: 'chrome89' }, // federation needs top-level await
  };
});
