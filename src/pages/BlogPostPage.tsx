import { Fragment } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import { blogPosts, getPostBySlug } from '../data/blogPosts'
import { blogPageMeta, pageMeta } from '../data/pageMeta'
import { blogPostSchema } from '../data/schema'
import './LegalPage.css'
import './BlogPage.css'

function renderRichText(text: string) {
  const parts = text.split(/(\[\[cmd:[^\]]+\]\])/g)
  return parts.map((part, idx) => {
    if (part.startsWith('[[cmd:') && part.endsWith(']]')) {
      const cmd = part.slice(6, -2)
      return (
        <span key={idx} className="blog-cmd">
          {cmd}
        </span>
      )
    }
    return <Fragment key={idx}>{part}</Fragment>
  })
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined
  const meta = slug ? blogPageMeta[slug] : undefined

  if (!post || !meta) {
    return (
      <>
        <PageMeta
          title={`Post not found | ${pageMeta.blog.title}`}
          description={pageMeta.blog.description}
          path="/blog"
          noindex
        />
        <Header />
        <div className="legal-page">
          <section className="legal-hero">
            <div className="container">
              <h1>Post not found</h1>
              <p className="legal-updated">
                That article doesn&apos;t exist or may have moved.
              </p>
            </div>
          </section>
          <section className="container">
            <p className="blog-back">
              <Link to="/blog">Back to blog</Link>
            </p>
          </section>
        </div>
        <Footer />
      </>
    )
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <PageMeta
        title={meta.title}
        description={meta.description}
        path={meta.path}
        image={post.image}
        jsonLd={blogPostSchema(post)}
      />
      <Header />
      <article className="legal-page blog-post-page">
        <section className="legal-hero">
          <div className="container blog-post-hero">
            <p className="blog-post-breadcrumb">
              <Link to="/blog">Blog</Link>
              <span aria-hidden="true"> / </span>
              <span>{post.tag}</span>
            </p>
            <div className="blog-card-meta blog-post-meta">
              <span className="blog-card-tag">{post.tag}</span>
              <time dateTime={post.updatedIso ?? post.dateIso}>{post.date}</time>
              <span>· {post.readTime}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="legal-updated">{post.excerpt}</p>
          </div>
        </section>

        <div className="container">
          <div className="blog-post-image-wrap">
            <img
              src={post.image}
              alt={post.imageAlt}
              className="blog-post-image"
            />
          </div>

          <div className="blog-post-content">
            <div className="blog-direct-answer">
              <span className="blog-direct-answer-label">Quick Answer</span>
              <p>{post.directAnswer}</p>
            </div>

            {post.sections.map((section, sIdx) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={`${sIdx}-${pIdx}`}>{renderRichText(paragraph)}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 48)}>{renderRichText(bullet)}</li>
                    ))}
                  </ul>
                )}
                {sIdx === 1 && (
                  <p className="blog-bang">{post.bangLine}</p>
                )}
              </section>
            ))}

            <div className="blog-post-inline-links" aria-label="Related tools and guides">
              {post.inlineLinks.map((link) => (
                <Link key={link.to} to={link.to} className="blog-inline-pill">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="blog-post-disclaimers">
              <p>
                <strong>Faith First (Not a Halachic Authority):</strong>{' '}
                Jewish FastTrack is a personal observance companion, not a
                halachic authority. Always follow your local rabbi or community
                timetable for exact fast start and nightfall times.
              </p>
              <p>
                <strong>Science Clear (Not Medical Advice):</strong>{' '}
                Autophagy and metabolic timelines are educational estimates
                only, not medical advice or a diagnostic claim. If you are
                pregnant, nursing, managing diabetes or another medical
                condition, or taking medication, consult your physician before
                fasting.
              </p>
            </div>

            {post.faqs.length > 0 && (
              <section className="blog-post-faqs">
                <h2>Frequently Asked Questions</h2>
                <div className="blog-faq-list">
                  {post.faqs.map((item) => (
                    <article key={item.q} className="blog-faq-item">
                      <h3>{item.q}</h3>
                      <p>{item.a}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section className="blog-post-cta">
              <h2>Keep Faith First and Science Clear on Every Fast Day</h2>
              <p>
                Download <strong>Jewish FastTrack</strong> (listed on the App
                Store and Google Play as <em>Jewish Fasting Tracker</em>, free
                to download with an optional in-app subscription) for
                location-based fast alerts, personalized autophagy estimates,
                hydration guidance, and a teshuvah reflection journal.
              </p>
              <StoreBadges />
            </section>
          </div>

          <div className="blog-post-related">
            <h2>More articles</h2>
            <div className="blog-related-grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="blog-related-card"
                >
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  <strong>{item.title}</strong>
                </Link>
              ))}
            </div>
          </div>

          <p className="blog-back">
            <Link to="/fast-days-2027">2027 Fast Calendar</Link>
            {' · '}
            <Link to="/autophagy-calculator">Autophagy Calculator</Link>
            {' · '}
            <Link to="/blog">Back to blog</Link>
            {' · '}
            <Link to="/">Home</Link>
          </p>
        </div>
      </article>
      <Footer />
    </>
  )
}
