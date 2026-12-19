import { ContactSection } from '../components/home/ContactSection'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function Contact() {
  useDocumentTitle('Contact')
  return (
    <div className="pt-4">
      <h1 className="sr-only">Contact Deep Institute</h1>
      <ContactSection />
    </div>
  )
}
