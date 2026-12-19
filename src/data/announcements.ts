/**
 * Current announcements. Intentionally empty: the notices on the existing website
 * date from 2018 and must not be shown as current. Add items here (newest first)
 * once the institute supplies them.
 */
export type Announcement = {
  date: string // ISO date, e.g. '2027-01-05'
  category: 'Admissions' | 'Examinations' | 'Holiday' | 'Academic Calendar' | 'Institute News'
  title: string
  body?: string
}

export const announcements: Announcement[] = []

export const announcementCategories: Announcement['category'][] = [
  'Admissions', 'Examinations', 'Holiday', 'Academic Calendar', 'Institute News',
]
