import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { lingui } from '@lingui/vite-plugin'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

export default defineConfig(({ mode }) => {
  // Merge OS env vars (highest priority) with .env file values
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }

  const TAG_V1 = env.VITE_TAG_V1 ?? 'YYYY-MM-DD'
  const API_PREFIX = `api/${TAG_V1}`
  const API_URL = env.VITE_API_URL ?? 'http://localhost:2010'
  const WEB_PORT = parseInt(env.VITE_WEB_DEV_PORT ?? '2020', 10)

  return {
    clearScreen: false,
    plugins: [react(), lingui(), vanillaExtractPlugin()],
    server: {
      port: WEB_PORT,
      proxy: {
        [`/${API_PREFIX}/graphql`]: API_URL,
        [`/${API_PREFIX}/auth`]: API_URL,
      },
    },
  }
})
