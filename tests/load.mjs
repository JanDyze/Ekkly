import { createServer } from 'vite'
import { after } from 'node:test'

/**
 * Loads the app's own files the way the app does (imports without an
 * extension, JSON, import.meta.env), which plain Node cannot. Nothing is
 * served and nothing is contacted.
 */
const server = await createServer({
  configFile: false,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})
after(() => server.close())

export const load = (path) => server.ssrLoadModule(path)
