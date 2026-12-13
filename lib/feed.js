const BLOG_URL = 'https://blog.aliframdani.com'
const YT_FEED_URL = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCR9spTFOb9XhL04ayj5tVOQ'
const LIMIT = 3

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#x27': "'", '#39': "'", '#x22': '"' }

function decode(text) {
  return text
    .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (match, code) => {
      if (ENTITIES[code.toLowerCase()]) return ENTITIES[code.toLowerCase()]
      if (code[0] === '#') {
        const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
        return Number.isFinite(n) ? String.fromCodePoint(n) : match
      }
      return match
    })
    .trim()
}

function stripTags(html) {
  return decode(html.replace(/<!--.*?-->/gs, '').replace(/<[^>]+>/g, ''))
}

function pick(source, regex) {
  const match = source.match(regex)
  return match ? match[1] : ''
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (portfolio feed)' } })
  if (!res.ok) throw new Error(`${url} responded ${res.status}`)
  return res.text()
}

export async function fetchPosts() {
  const html = await fetchText(BLOG_URL)
  const cards = html.match(/<a class="post-card"[^>]*>.*?<\/a>/gs) || []

  return cards.slice(0, LIMIT).map(card => {
    const meta = pick(card, /<div class="post-card-meta">(.*?)<\/div>/s)
    return {
      title: stripTags(pick(card, /<h2[^>]*>(.*?)<\/h2>/s)),
      excerpt: stripTags(pick(card, /<p[^>]*>(.*?)<\/p>/s)),
      url: BLOG_URL + pick(card, /href="([^"]+)"/),
      date: pick(card, /dateTime="([^"]+)"/),
      readTime: stripTags(pick(meta, /<span>(.*?)<\/span>/s)),
    }
  })
}

export async function fetchVideos() {
  const xml = await fetchText(YT_FEED_URL)
  const entries = xml.match(/<entry>.*?<\/entry>/gs) || []

  return entries.slice(0, LIMIT).map(entry => {
    const id = pick(entry, /<yt:videoId>(.*?)<\/yt:videoId>/)
    return {
      id,
      title: decode(pick(entry, /<title>(.*?)<\/title>/s)),
      url: pick(entry, /<link rel="alternate" href="([^"]+)"/),
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      date: pick(entry, /<published>(.*?)<\/published>/),
    }
  })
}

export async function getFeed() {
  const [posts, videos] = await Promise.allSettled([fetchPosts(), fetchVideos()])
  return {
    posts: posts.status === 'fulfilled' ? posts.value : null,
    videos: videos.status === 'fulfilled' ? videos.value : null,
  }
}
