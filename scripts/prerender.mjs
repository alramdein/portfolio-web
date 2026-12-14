import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const SITE = 'https://aliframdani.com'

const { render } = await import(join(ssrDir, 'entry-server.js'))
const projects = JSON.parse(await readFile(join(root, 'src/data/portfolio.json'), 'utf8'))
const template = await readFile(join(dist, 'index.html'), 'utf8')

const escape = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const routes = [
  { url: '/', file: 'index.html' },
  ...projects.map(p => ({
    url: `/work/${p.slug}`,
    file: `work/${p.slug}.html`,
    title: `${p.title} — Alif Ramdani`,
    description: p.tagline,
  })),
]

for (const route of routes) {
  const rendered = render(route.url)
  // React emits resource hints (e.g. image preloads) ahead of the app markup; they belong in <head>.
  const hints = rendered.match(/^(?:<link[^>]*>)*/)[0]
  let html = template
    .replace('</head>', `${hints}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${rendered.slice(hints.length)}</div>`)

  if (route.title) {
    const url = SITE + route.url
    html = html
      .replace(/<title>.*?<\/title>/s, `<title>${escape(route.title)}</title>`)
      .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${escape(route.description)}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${escape(route.title)}"`)
      .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${escape(route.description)}"`)
      .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${escape(route.title)}"`)
      .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
      .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
      .replace('<meta property="og:type" content="profile" />', '<meta property="og:type" content="article" />')
  }

  const out = join(dist, route.file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${route.url}`)
}

await rm(ssrDir, { recursive: true, force: true })
