/**
 * Classes and subjects as listed in the existing website's "Classes" menu.
 * No durations, fees, batch sizes or dates are stated because none are published.
 */
export type ClassProgramme = {
  id: string
  label: string
  numeral: string
  group: 'secondary' | 'senior'
  subjects: string[]
  description: string
}

export const classes: ClassProgramme[] = [
  {
    id: 'class-7',
    label: 'Class 7',
    numeral: 'VII',
    group: 'secondary',
    subjects: ['Mathematics', 'Science'],
    description: 'Strengthening core concepts in Mathematics and Science, following the NCERT syllabus.',
  },
  {
    id: 'class-8',
    label: 'Class 8',
    numeral: 'VIII',
    group: 'secondary',
    subjects: ['Mathematics', 'Science'],
    description: 'Building clarity and confidence in Mathematics and Science ahead of secondary classes.',
  },
  {
    id: 'class-9',
    label: 'Class 9',
    numeral: 'IX',
    group: 'secondary',
    subjects: ['Mathematics', 'Science', 'Social Studies'],
    description: 'A strong secondary-level foundation across Mathematics, Science and Social Studies.',
  },
  {
    id: 'class-10',
    label: 'Class 10',
    numeral: 'X',
    group: 'secondary',
    subjects: ['Mathematics', 'Science', 'Social Studies'],
    description: 'Focused CBSE board-examination preparation with regular tests and practice.',
  },
  {
    id: 'class-11',
    label: 'Class 11',
    numeral: 'XI',
    group: 'senior',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Economics'],
    description: 'Subject-wise support for the step up to senior secondary concepts.',
  },
  {
    id: 'class-12',
    label: 'Class 12',
    numeral: 'XII',
    group: 'senior',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Accountancy'],
    description: 'Board-examination preparation across science and commerce subjects.',
  },
]

export const programmeGroups = [
  {
    id: 'secondary',
    title: 'Secondary Education',
    range: 'Classes 7 – 10',
    summary: 'Concept-based learning in Mathematics, Science and Social Studies, building towards CBSE board examinations.',
  },
  {
    id: 'senior',
    title: 'Senior Secondary Education',
    range: 'Classes 11 – 12',
    summary: 'Individual subject support across Science and Commerce streams for Classes 11 and 12.',
  },
] as const

/** Mentioned on the existing website as supplementary courses. Current availability unconfirmed. */
export const supplementaryProgrammes = ['NTSE', 'Olympiad', 'IIT-JEE Foundation', 'NEET Foundation']

const L = 'https://deepinstitutenoida.com'
/**
 * Subject reference pages that already exist on the current website (NCERT syllabus pages).
 * Social Studies (Classes 9 & 10) has no page on the existing site.
 */
export const legacySubjectPages: Record<string, Record<string, { url: string; label: string }>> = {
  'class-7': {
    Mathematics: { url: `${L}/ncert-mathematics-class-7-syllabus/`, label: 'NCERT syllabus' },
    Science: { url: `${L}/science-physics-chemistry-biology`, label: 'NCERT syllabus & course features' },
  },
  'class-8': {
    Mathematics: { url: `${L}/ncert-mathematics-class-8-syllabus/`, label: 'NCERT syllabus' },
    Science: { url: `${L}/ncert-science-class-8-syllabus/`, label: 'NCERT syllabus' },
  },
  'class-9': {
    Mathematics: { url: `${L}/ncert-mathematics-class-9-syllabus/`, label: 'NCERT syllabus' },
    Science: { url: `${L}/ncert-science-class-9-syllabus/`, label: 'NCERT syllabus' },
  },
  'class-10': {
    Mathematics: { url: `${L}/cbse-class-10-new-exam-pattern-a-marking-scheme/`, label: 'Exam pattern & marking scheme' },
    Science: { url: `${L}/ncert-science-class-10-syllabus-and-blue-print/`, label: 'NCERT syllabus' },
  },
  'class-11': {
    Mathematics: { url: `${L}/ncert-mathematics-class-11-syllabus/`, label: 'NCERT syllabus' },
    Physics: { url: `${L}/NCERT-Physics-Class-11-Syllabus/`, label: 'NCERT syllabus' },
    Chemistry: { url: `${L}/ncert-chemistry-class-11-syllabus-and-blue-print/`, label: 'Syllabus & blueprint' },
    Economics: { url: `${L}/ncert-economics-class-11-syllabus-and-blue-print/`, label: 'Syllabus & blueprint' },
  },
  'class-12': {
    Mathematics: { url: `${L}/ncert-mathematics-class-12-syllabus-and-blue-print/`, label: 'Syllabus & blueprint' },
    Physics: { url: `${L}/ncert-physics-class-12-syllabus-and-blue-print/`, label: 'Syllabus & blueprint' },
    Chemistry: { url: `${L}/ncert-chemistry-class-12-syllabus-and-blue-print/`, label: 'Syllabus & blueprint' },
    Biology: { url: `${L}/ncert-biology-class-12-syllabus-and-blue-print-2/`, label: 'Syllabus & blueprint' },
    Economics: { url: `${L}/ncert-economics-class-12-syllabus-and-blue-print/`, label: 'Syllabus & blueprint' },
    Accountancy: { url: `${L}/ncert-accountancy-class-12-syllabus-and-blue-print/`, label: 'Syllabus & blueprint' },
  },
}
