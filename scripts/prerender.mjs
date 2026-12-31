import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const serverDir = path.join(rootDir, 'dist-server')

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function replaceOrInsertMeta(html, attr, key, content) {
  const escaped = escapeAttr(content)
  const tag = `<meta ${attr}="${key}" content="${escaped}" />`
  const re = new RegExp(`<meta\\s+[^>]*${attr}=["']${key}["'][^>]*\\/?>`, 'i')
  if (re.test(html)) {
    return html.replace(re, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function removeMeta(html, attr, key) {
  const re = new RegExp(`\\s*<meta\\s+[^>]*${attr}=["']${key}["'][^>]*\\/?>`, 'ig')
  return html.replace(re, '')
}

function replaceCanonical(html, canonical) {
  const tag = `<link rel="canonical" href="${escapeAttr(canonical)}" />`
  const re = /<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/i
  if (re.test(html)) {
    return html.replace(re, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function applyHead(template, head) {
  if (!head) return template

  let out = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(head.title)}</title>`,
  )
  out = replaceOrInsertMeta(out, 'name', 'description', head.description)
  out = replaceOrInsertMeta(out, 'name', 'robots', head.robots)
  out = replaceCanonical(out, head.canonical)

  out = replaceOrInsertMeta(out, 'property', 'og:type', head.ogType)
  out = replaceOrInsertMeta(out, 'property', 'og:title', head.title)
  out = replaceOrInsertMeta(out, 'property', 'og:description', head.description)
  out = replaceOrInsertMeta(out, 'property', 'og:url', head.canonical)
  out = replaceOrInsertMeta(out, 'property', 'og:image', head.ogImage)

  if (head.ogImageWidth && head.ogImageHeight) {
    out = replaceOrInsertMeta(out, 'property', 'og:image:width', head.ogImageWidth)
    out = replaceOrInsertMeta(out, 'property', 'og:image:height', head.ogImageHeight)
  } else {
    out = removeMeta(out, 'property', 'og:image:width')
    out = removeMeta(out, 'property', 'og:image:height')
  }

  out = replaceOrInsertMeta(out, 'name', 'twitter:title', head.title)
  out = replaceOrInsertMeta(out, 'name', 'twitter:description', head.description)
  out = replaceOrInsertMeta(out, 'name', 'twitter:image', head.ogImage)

  if (head.jsonLd && head.jsonLd.length > 0) {
    const scripts = head.jsonLd
      .map(
        (entry) =>
          `    <script type="application/ld+json" data-page-meta-jsonld="true">${JSON.stringify(entry).replace(/<\//g, '<\\/')}</script>`,
      )
      .join('\n')
    out = out.replace('</head>', `${scripts}\n  </head>`)
  }

  return out
}

async function main() {
  const templatePath = path.join(distDir, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf-8')
  const { render, getRoutes } = await import(path.join(serverDir, 'entry-server.js'))

  const routes = getRoutes()
  for (const route of routes) {
    const { html, head } = render(route)
    let page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    page = applyHead(page, head)

    if (route === '/') {
      const outFile = path.join(distDir, 'index.html')
      fs.writeFileSync(outFile, page, 'utf-8')
      console.log(`[prerender] ${route} -> ${path.relative(rootDir, outFile)}`)
    } else if (route === '/404') {
      const outFile = path.join(distDir, '404.html')
      fs.writeFileSync(outFile, page, 'utf-8')
      console.log(`[prerender] ${route} -> ${path.relative(rootDir, outFile)}`)
    } else {
      const clean = route.replace(/^\/+|\/+$/g, '')
      const dirFile = path.join(distDir, clean, 'index.html')
      const flatFile = path.join(distDir, `${clean}.html`)
      fs.mkdirSync(path.dirname(dirFile), { recursive: true })
      fs.writeFileSync(dirFile, page, 'utf-8')
      fs.writeFileSync(flatFile, page, 'utf-8')
      console.log(`[prerender] ${route} -> ${path.relative(rootDir, dirFile)} + ${path.relative(rootDir, flatFile)}`)
    }
  }

  fs.rmSync(serverDir, { recursive: true, force: true })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
