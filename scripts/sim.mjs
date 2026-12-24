import { resolve } from 'node:path';
import { createServer } from 'vite';

const server = await createServer({
  configFile: resolve(process.cwd(), 'vite.config.ts'),
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: 'custom',
});

try {
  await server.ssrLoadModule(process.argv.includes("--invariants")?"/scripts/invariants.ts":process.argv.includes('--relationships')?'/scripts/relationshipSim.ts':(process.argv.includes('--careers')||process.argv.includes('--money'))?'/scripts/workSim.ts':process.argv.includes('--university')?'/scripts/universitySim.ts':process.argv.includes('--teens')?'/scripts/teenSim.ts':'/scripts/simCore.ts');
} finally {
  await server.close();
}
