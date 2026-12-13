import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { getFeed } from './lib/feed.js'

function devFeedApi() {
  return {
    name: 'dev-feed-api',
    configureServer(server) {
      server.middlewares.use('/api/feed', async (req, res) => {
        res.setHeader('content-type', 'application/json')
        res.end(JSON.stringify(await getFeed()))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), devFeedApi()],
})
