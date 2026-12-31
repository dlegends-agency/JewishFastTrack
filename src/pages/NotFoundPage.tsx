import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import './LegalPage.css'

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Jewish FastTrack"
        description="The page you requested could not be found on Jewish FastTrack."
        path="/404"
        noindex
      />
      <Header />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Page not found</h1>
            <p className="legal-updated">
              That page does not exist or may have moved.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              Return to the{' '}
              <Link to="/">Jewish FastTrack home page</Link>, try the{' '}
              <Link to="/autophagy-calculator">
                Jewish Fast &amp; Autophagy Calculator
              </Link>
              , or browse our{' '}
              <Link to="/blog">fasting &amp; autophagy guides</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
