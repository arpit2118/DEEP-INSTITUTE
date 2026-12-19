# Content Inventory and Client Confirmations

Audit of https://deepinstitutenoida.com/ (WordPress) carried out before implementation, using the public
pages and the site's public WordPress REST API. Original images were downloaded, optimised to WebP and
stored in `src/assets/images/`.

## 1. Pages audited

| Page | Status | What it contains |
| --- | --- | --- |
| Home | ✅ read | Tagline, 3 book promos (XII, XI, X), 2018 notice board, About summary, placeholder "Our Students" counters ("1+"), team of 5 with quotes, 4 testimonials, FAQ (2), address, contact details, hours |
| About Us | ✅ read | Introduction (est. 2009, registration no. 332/2010, ISO 9001:2008 claim), 12 reasons to join, Commitments, **"Our Vision" is still Lorem Ipsum**, Objective |
| Course Catalog (`/courses`) | ⚠️ empty | Page body is empty (LMS plugin shell) |
| Class 7–12 menu | ✅ read | Subjects per class (see `src/data/courses.ts`); most subjects link to NCERT syllabus pages |
| Subject pages | ✅ read | 17 NCERT syllabus or blueprint pages; the Class 7 Science page also lists "Deep Institute Course Features" |
| Social Studies (Classes 9, 10) | ❌ no page | Menu item links to `#` |
| Deep Mathematics | ✅ read | 7 book covers; **all descriptions are Lorem Ipsum** |
| Blog | ✅ listed | Syllabus posts only |
| Our Valuable Students | ✅ read | Three short sentences; no student data |
| Results | ✅ read | 12 result cards (name, school, %), plus unverified claims ("95%+ every year", "100% in boards", "crack IIT-JEE, NEET…") |
| Gallery | ✅ read | ~30 photographs from 2018 |
| Testimonials | ✅ read | 6 testimonials (see note on "Mila Kunis" below) |
| Infrastructure | ✅ read | CCTV classrooms, books and stationery (reference publishers), sample papers |
| Deep Updates / Notice Board | ✅ read | 4 notices dated June–September 2018 |
| Login / Register | ℹ️ | Default WordPress login and registration; not part of the public experience, so not reproduced |

## 2. Preserved on the new homepage

- Name, tagline "Where Dedication Meets Success", established 2009, full address, both phone numbers, email, study hours.
- Every class and subject exactly as in the original menu; supplementary programmes (NTSE, Olympiad,
  IIT-JEE Foundation, NEET Foundation) shown with "enquire about current availability".
- All 12 "Reasons to Join" (grammar lightly corrected, meaning unchanged).
- Commitments and course features, presented as the 5-step teaching approach.
- All 7 publications with their **original covers**. Descriptions for X, XI and XII paraphrase the original
  homepage text. The "helps to score 100%" claim was removed.
- Team: 5 names, designations, original photographs (4 of 5) and their personal quotes.
- 4 homepage testimonials, wording unchanged.
- 12 result cards with original photos, names, schools and percentages.
- Infrastructure facts (CCTV during tests, reference books, question-paper collection).
- 2 original FAQ answers. The other FAQ answers use only facts already published on the site.
- Original classroom and event photographs (no stock or AI imagery of the institute).

## 3. Deliberately not shown (needs verification)

| Item | Reason |
| --- | --- |
| "One of the leading institutes in Delhi NCR" | Unverifiable superlative |
| ISO 9001:2008 certification | ISO 9001:2008 was withdrawn in 2018; confirm the current certificate (e.g. ISO 9001:2015) |
| Registration no. 332/2010 under the Indian Registration Act, 1908 | Confirm before publishing |
| Results-page claims ("95%+ every year", "100% in boards", "crack IIT-JEE, NEET, CPT…", "hundreds of students") | No supporting data |
| "Our Students" counters ("Mathematics 1+") | Theme placeholder values |
| "Our Vision" text | Lorem Ipsum on the original page |
| 2018 notices | Outdated. The announcements component shows an empty state. |
| Testimonials from "Mila Kunis", Yash Nagar and Pranjal Jha (Testimonials page) | "Mila Kunis" appears to be leftover theme demo text, and it carries the same quote that the homepage attributes to Akshit Basur. Yash Nagar and Pranjal Jha can be added once confirmed. |

## 4. Client confirmation checklist

1. Phone, mobile, email, address and study hours are still current.
2. Which number (if any) supports WhatsApp.
3. Facebook page and YouTube channel are official and active.
4. Results: examination year, class and subject for each of the 12 cards; consent to republish student photos.
5. Testimonials: permission to republish, and whether to add Yash Nagar and Pranjal Jha.
6. Team: is everyone still current? Supply an approved photo of Garima Kulshreshtha (the original is
   114×99 px) and higher-resolution photos of the others.
7. Publications: descriptions for Deep Mathematics IX and Deep Science IX and X, and whether and how copies can be obtained.
   *Note:* the printed covers read "A WAY TO EFFECIENCY" (misspelt). The website does not quote this subtitle.
8. Current availability of NTSE, Olympiad, IIT-JEE Foundation and NEET Foundation preparation.
9. Fees and batch timings: the FAQ directs visitors to contact the institute. Confirm this approach.
10. ISO certificate and registration details (see section 3).
11. Production domain (for canonical and Open Graph URLs) and the enquiry form provider.
12. Newer, higher-quality photographs of classrooms and events. The current images are 2018 phone photos.

## 5. Phase 2 pages

About Us · Courses (index and one page per class/subject) · Deep Mathematics and Deep Science ·
Faculty · Results · Gallery (with lightbox) · Contact · Announcements and Notices · optional Blog/Resources
(the old site's NCERT syllabus pages).
