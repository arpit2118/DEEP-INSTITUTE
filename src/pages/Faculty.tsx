import { PlannedPage } from '../components/PlannedPage'

export default function Faculty() {
  return (
    <PlannedPage
      eyebrow="Our Team"
      title="Meet Our Team"
      intro="The people who guide Deep Institute’s students and classrooms."
      homeSection="faculty"
      planned={['Full team profiles', 'Subjects taught (after confirmation)', 'Approved, up-to-date photographs']}
    />
  )
}
