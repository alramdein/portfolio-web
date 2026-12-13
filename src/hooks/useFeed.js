import { useEffect, useState } from 'react'
import snapshot from '../data/content.json'

export default function useFeed() {
  const [feed, setFeed] = useState(snapshot)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/feed', { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then(live => {
        if (!live) return
        setFeed(prev => ({
          posts: live.posts?.length ? live.posts : prev.posts,
          videos: live.videos?.length ? live.videos : prev.videos,
        }))
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  return feed
}
