import { defineConfig } from 'vitest/config'

// Sin el plugin de Cloudflare: las pruebas llaman a las funciones directamente.
export default defineConfig({ test: { include: ['tests/**/*.test.ts'] } })
