import { getFeed } from '../lib/feed.js'

export default async function handler(req, res) {
  const feed = await getFeed()
  res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400')
  res.status(200).json(feed)
}
