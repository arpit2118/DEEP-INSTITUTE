/**
 * Testimonials exactly as published on the existing homepage (wording unchanged,
 * apart from punctuation). Original photos are tiny thumbnails, so initials are used.
 */
export type Testimonial = { quote: string; name: string; role: string }

export const testimonials: Testimonial[] = [
  { quote: 'The environment of the Institute is very pleasant and I love to study.', name: 'Manas Keshri', role: 'Student' },
  { quote: 'East or west, Deep Institute is the best. Deep sir is fantabulous.', name: 'Akshit Basur', role: 'Student' },
  { quote: 'A place where there is a great transfer of thoughts as well as knowledge. A great place to study.', name: 'Saubhagya Chaturvanshi', role: 'Student' },
  { quote: 'Studying in Deep Institute gave me a great push in studies. Deep Institute is the best.', name: 'Uday Chaudhary', role: 'Student' },
]
