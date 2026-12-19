const imgs = import.meta.glob<string>('../assets/images/results/*.webp', { eager: true, import: 'default' })
const img = (slug: string) => imgs[`../assets/images/results/${slug}.webp`]

/**
 * Result cards exactly as published on the existing website's Results page
 * (uploaded September 2018). The examination year, class and subject are NOT
 * stated on the original cards and must be confirmed by the institute.
 * Reconfirm consent before republishing student photographs.
 */
export type Result = { name: string; school: string; score: string; photo: string }

export const results: Result[] = [
  { name: 'Puranjay Singh', school: 'Ryan International', score: '100%', photo: img('puranjay-singh') },
  { name: 'Khushboo Gupta', school: 'Lotus Valley International', score: '99%', photo: img('khushboo-gupta') },
  { name: 'Siddhant Budhiraja', school: 'Amity International', score: '99%', photo: img('siddhant-budhiraja') },
  { name: 'Vaishnavi Sachin Kataria', school: 'Genesis Global School', score: '99%', photo: img('vaishnavi-kataria') },
  { name: 'Sanjhana H', school: 'The Khaitan School', score: '99%', photo: img('sanjhana-h') },
  { name: 'Parth Garg', school: 'Amity International', score: '98%', photo: img('parth-garg') },
  { name: 'Nikita Mehra', school: 'Cambridge School', score: '97%', photo: img('nikita-mehra') },
  { name: 'Kunal Nagar', school: 'Somerville School', score: '97%', photo: img('kunal-nagar') },
  { name: 'Shreya Khurana', school: 'Amity International', score: '97%', photo: img('shreya-khurana') },
  { name: 'Chitra Chanda', school: 'The Khaitan School', score: '97%', photo: img('chitra-chanda') },
  { name: 'Vanshita Nagar', school: 'Somerville School', score: '96%', photo: img('vanshita-nagar') },
  { name: 'Kavya Kohli', school: 'Ahlcon Public School', score: '95%', photo: img('kavya-kohli') },
]
