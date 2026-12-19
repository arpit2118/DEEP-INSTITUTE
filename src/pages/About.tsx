import { PlannedPage } from '../components/PlannedPage'

export default function About() {
  return (
    <PlannedPage
      eyebrow="About Us"
      title="Our Journey Since 2009"
      intro="Deep Institute was established in 2009 in Greater Noida and has grown through hard work, devotion and dedication."
      homeSection="about"
      legacyPath="/about-us/"
      planned={[
        'The institute’s history and introduction',
        'Commitments, vision and objectives',
        'The 12 reasons to join Deep Institute',
        'Registration and certification details (after confirmation)',
      ]}
    />
  )
}
