import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    cors: true,
  },
  plugins: [
    federation({
      name: 'host_app',
      filename: 'remoteEntry.js',
      manifest: true,
      dts: false,
      dev: true,
      runtime: 'enhanced',
      remotes: {},
      exposes: {},
      shared: {},
    }),
  ],
});
