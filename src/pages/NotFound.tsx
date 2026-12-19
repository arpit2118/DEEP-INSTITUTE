import { Button } from '../components/Button'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="container-page py-28 text-center">
      <p className="eyebrow justify-center">404</p>
      <h1 className="heading-display mt-4 text-4xl">This page could not be found.</h1>
      <p className="mt-4 text-muted">The link may be outdated, or the page may have moved.</p>
      <Button href="/" className="mt-8">Return to the homepage</Button>
    </section>
  )
}
