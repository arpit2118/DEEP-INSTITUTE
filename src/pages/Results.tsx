import { PlannedPage } from '../components/PlannedPage'

export default function Results() {
  return (
    <PlannedPage
      eyebrow="Results"
      title="Student Results"
      intro="A record of student achievements at Deep Institute."
      homeSection="results"
      legacyPath="/results/"
      planned={['Year-wise results with class and subject', 'Student achievement stories (with consent)', 'Competitive examination achievements (after verification)']}
    />
  )
}
