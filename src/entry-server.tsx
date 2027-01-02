import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { ThemeProvider } from './context/ThemeContext'
import { HeadCollectorContext, type CollectedHead } from './components/PageMeta'
import { blogPosts } from './data/blogPosts'

export function getRoutes(): string[] {
  return [
    '/',
    '/autophagy-calculator',
    '/fast-days-2027',
    '/blog',
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/report-audit',
    '/404',
  ]
}

export function render(url: string): { html: string; head: CollectedHead | null } {
  const headCollector: { current: CollectedHead | null } = { current: null }

  const html = renderToString(
    <HeadCollectorContext.Provider value={headCollector}>
      <ThemeProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </ThemeProvider>
    </HeadCollectorContext.Provider>,
  )

  return { html, head: headCollector.current }
}
