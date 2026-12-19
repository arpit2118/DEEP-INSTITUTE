import { PlannedPage } from '../components/PlannedPage'

export default function Gallery() {
  return (
    <PlannedPage
      eyebrow="Gallery"
      title="Life at Deep Institute"
      intro="Classrooms, events and everyday learning at the institute."
      homeSection="gallery"
      legacyPath="/gallery/"
      planned={['The complete photo gallery with a full-screen viewer', 'Infrastructure and facilities', 'Events and celebrations']}
    />
  )
}
