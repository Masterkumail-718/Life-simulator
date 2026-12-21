import { resolve } from 'node:path';
import { createServer } from 'vite';

const server = await createServer({
  configFile: resolve(process.cwd(), 'vite.config.ts'),
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: 'custom',
});

try {
  await server.ssrLoadModule('/scripts/simCore.ts');
} finally {
  await server.close();
}
