import m9 from '../assets/images/books/deep-mathematics-9.webp'
import m10 from '../assets/images/books/deep-mathematics-10.webp'
import m11 from '../assets/images/books/deep-mathematics-11.webp'
import m12a from '../assets/images/books/deep-mathematics-12-vol-1.webp'
import m12b from '../assets/images/books/deep-mathematics-12-vol-2.webp'
import s9 from '../assets/images/books/deep-science-9.webp'
import s10 from '../assets/images/books/deep-science-10.webp'

/**
 * Publications shown on the existing website. Covers are the original images.
 * Descriptions for Classes X, XI and XII paraphrase the existing homepage copy
 * (the "helps to score 100%" claim has been removed). Others have no published
 * description yet, so only factual series information is shown.
 * No prices, availability or purchase links are stated.
 */
export type Book = {
  id: string
  series: 'Deep Mathematics' | 'Deep Science'
  title: string
  classLabel: string
  cover: string
  description: string
  descriptionVerified: boolean
}

const xii =
  'Designed for CBSE board examinations, with board examination papers and board model questions drawn from NCERT and Exemplar books.'

export const books: Book[] = [
  { id: 'deep-mathematics-9', series: 'Deep Mathematics', title: 'Deep Mathematics', classLabel: 'Class IX', cover: m9, description: 'Part of the Deep Mathematics series, prepared for Class IX students.', descriptionVerified: false },
  { id: 'deep-mathematics-10', series: 'Deep Mathematics', title: 'Deep Mathematics', classLabel: 'Class X', cover: m10, description: 'Designed for board examinations, with 15 years of CBSE board examination question papers and board model questions from NCERT and Exemplar books.', descriptionVerified: true },
  { id: 'deep-mathematics-11', series: 'Deep Mathematics', title: 'Deep Mathematics', classLabel: 'Class XI', cover: m11, description: 'A wide collection of questions from sample papers and test papers, alongside NCERT and Exemplar books.', descriptionVerified: true },
  { id: 'deep-mathematics-12-vol-1', series: 'Deep Mathematics', title: 'Deep Mathematics', classLabel: 'Class XII · Volume I', cover: m12a, description: xii, descriptionVerified: true },
  { id: 'deep-mathematics-12-vol-2', series: 'Deep Mathematics', title: 'Deep Mathematics', classLabel: 'Class XII · Volume II', cover: m12b, description: xii, descriptionVerified: true },
  { id: 'deep-science-9', series: 'Deep Science', title: 'Deep Science', classLabel: 'Class IX', cover: s9, description: 'Part of the Deep Science series, prepared for Class IX students.', descriptionVerified: false },
  { id: 'deep-science-10', series: 'Deep Science', title: 'Deep Science', classLabel: 'Class X', cover: s10, description: 'Part of the Deep Science series, prepared for Class X students.', descriptionVerified: false },
]
