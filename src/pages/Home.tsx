import { Hero } from '../components/Hero'
import { AboutSection } from '../components/home/AboutSection'
import { ProgrammesSection } from '../components/home/ProgrammesSection'
import { WhyChooseSection } from '../components/home/WhyChooseSection'
import { ApproachSection } from '../components/home/ApproachSection'
import { PublicationsSection } from '../components/home/PublicationsSection'
import { FacultySection } from '../components/home/FacultySection'
import { ResultsSection } from '../components/home/ResultsSection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'
import { GallerySection } from '../components/home/GallerySection'
import { AnnouncementsSection } from '../components/home/AnnouncementsSection'
import { FAQSection } from '../components/home/FAQSection'
import { AdmissionCTA } from '../components/home/AdmissionCTA'
import { ContactSection } from '../components/home/ContactSection'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <AboutSection />
      <ProgrammesSection />
      <WhyChooseSection />
      <ApproachSection />
      <PublicationsSection />
      <FacultySection />
      <ResultsSection />
      <TestimonialsSection />
      <GallerySection />
      <AnnouncementsSection />
      <FAQSection />
      <AdmissionCTA />
      <ContactSection />
    </>
  )
}
