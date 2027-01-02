import { createContext, useContext, useEffect } from 'react'
import { absoluteUrl } from '../data/pageMeta'
import { DEFAULT_OG_IMAGE, SITE_NAME } from '../data/site'

export type CollectedHead = {
  title: string
  description: string
  canonical: string
  robots: string
  ogType: string
  ogImage: string
  ogImageWidth?: string
  ogImageHeight?: string
  jsonLd: Record<string, unknown>[]
}

export const HeadCollectorContext = createContext<{ current: CollectedHead | null } | null>(null)

type PageMetaProps = {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string,
): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
  return el
}

function removeMeta(attr: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove()
}

function upsertLink(rel: string, href: string): HTMLLinkElement {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
  return el
}

const JSON_LD_ATTR = 'data-page-meta-jsonld'

export default function PageMeta({
  title,
  description,
  path,
  image,
  noindex = false,
  jsonLd,
}: PageMetaProps) {
  const headCollector = useContext(HeadCollectorContext)
  const canonical = absoluteUrl(path)
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : absoluteUrl(image)
    : DEFAULT_OG_IMAGE
  const isDefaultImage = ogImage === DEFAULT_OG_IMAGE
  const ogType = path.startsWith('/blog/') ? 'article' : 'website'
  const robots = noindex ? 'noindex, nofollow' : 'index, follow'
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : ''

  if (headCollector) {
    const parsed = jsonLdKey
      ? (JSON.parse(jsonLdKey) as Record<string, unknown> | Record<string, unknown>[])
      : []
    headCollector.current = {
      title,
      description,
      canonical,
      robots,
      ogType,
      ogImage,
      ...(isDefaultImage ? { ogImageWidth: '1200', ogImageHeight: '630' } : {}),
      jsonLd: Array.isArray(parsed) ? parsed : [parsed],
    }
  }

  useEffect(() => {
    document.title = title

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)

    upsertMeta('property', 'og:type', ogType)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', ogImage)
    if (isDefaultImage) {
      upsertMeta('property', 'og:image:width', '1200')
      upsertMeta('property', 'og:image:height', '630')
    } else {
      removeMeta('property', 'og:image:width')
      removeMeta('property', 'og:image:height')
    }
    upsertMeta('property', 'og:locale', 'en_US')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', ogImage)

    upsertLink('canonical', canonical)

    document.head.querySelectorAll(`script[${JSON_LD_ATTR}]`).forEach((node) => node.remove())

    if (jsonLdKey) {
      const payload = JSON.parse(jsonLdKey) as
        | Record<string, unknown>
        | Record<string, unknown>[]
      const payloads = Array.isArray(payload) ? payload : [payload]
      for (const entry of payloads) {
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.setAttribute(JSON_LD_ATTR, 'true')
        script.textContent = JSON.stringify(entry)
        document.head.appendChild(script)
      }
    }

    return () => {
      document.head.querySelectorAll(`script[${JSON_LD_ATTR}]`).forEach((node) => node.remove())
    }
  }, [title, description, canonical, robots, ogType, ogImage, isDefaultImage, jsonLdKey])

  return null
}
