import session from '../assets/images/gallery/classroom-session.webp'
import batch from '../assets/images/gallery/classroom-batch.webp'
import group from '../assets/images/gallery/group-study.webp'
import book from '../assets/images/gallery/deep-mathematics-book.webp'
import test from '../assets/images/gallery/test-in-progress.webp'
import anniversary from '../assets/images/gallery/anniversary-celebration.webp'
import together from '../assets/images/gallery/students-together.webp'
import collab from '../assets/images/gallery/collaborative-learning.webp'
import withBooks from '../assets/images/gallery/students-with-books.webp'
import focus from '../assets/images/gallery/classroom-focus.webp'

/**
 * Original photographs from the existing website's gallery (2018).
 * File names were assigned during import; the alt text below describes what each photo actually shows.
 */
export const photos = {
  session: { src: session, alt: 'Students seated in a Deep Institute classroom with their notebooks open' },
  batch: { src: batch, alt: 'A full batch of students seated in a Deep Institute classroom' },
  group: { src: group, alt: 'Students studying together around a long table at Deep Institute' },
  book: { src: book, alt: 'A teacher smiling while reading a copy of Deep Mathematics' },
  anniversaryBoard: { src: test, alt: 'Teachers and students beside a whiteboard reading “Happy Anniversary Deep Institute”' },
  celebrationTable: { src: anniversary, alt: 'Teachers and students sharing refreshments during a celebration at the institute' },
  together: { src: together, alt: 'Students and teachers laughing together during a celebration at the institute' },
  collab: { src: collab, alt: 'Students working through their notebooks at a shared study table' },
  writing: { src: withBooks, alt: 'A classroom of students writing quietly at their desks' },
  boysGroup: { src: focus, alt: 'A group of students standing with their teachers during a celebration' },
}

export const galleryGrid = [
  { ...photos.writing, caption: 'Classrooms' },
  { ...photos.group, caption: 'Learning together' },
  { ...photos.collab, caption: 'Group study' },
  { ...photos.anniversaryBoard, caption: 'Institute anniversary' },
  { ...photos.celebrationTable, caption: 'Celebrations' },
]
