import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = process.env.GITHUB_REPOSITORY_NAME?.trim()
const mode = process.env.npm_config_mode

export default defineConfig({
  plugins: [react()],
  base: mode === 'github' || process.env.npm_lifecycle_event === 'build:github'
    ? `/${repoName || 'suno'}/`
    : '/',
})
