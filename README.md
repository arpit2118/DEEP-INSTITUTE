# Deep Institute — Website Redesign (Phase 1: Homepage)

A redesign concept for [Deep Institute](https://deepinstitutenoida.com/), Greater Noida.
Phase 1 delivers the complete homepage plus lightweight, clearly-labelled placeholder routes for Phase 2 pages.

**Stack:** React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · React Router 7 · Framer Motion · Lucide icons ·
self-hosted Plus Jakarta Sans and Playfair Display (no Google Fonts requests).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Project structure

```
src/
  components/          Navbar, Footer, Hero, SectionHeading, CourseCard, FacultyCard, BookCard,
                       TestimonialCarousel, FAQAccordion, EnquiryForm, Button, SmartLink, Reveal, ConfirmNote …
    home/              One file per homepage section (About, Programmes, WhyChoose, Approach, Publications,
                       Faculty, Results, Testimonials, Gallery, Announcements, FAQ, AdmissionCTA, Contact)
  pages/               Home (complete) · About, Courses, ClassDetail, DeepMathematics, Faculty, Results,
                       Gallery, Contact, NotFound (Phase 2 placeholders)
  data/                All content: site, courses, books, faculty, testimonials, results, reasons,
                       approach, faqs, gallery, announcements, navigation
  lib/                 enquiry submission, scroll helpers, active-section hook, document title
  assets/images/       Original institute photographs, book covers and logo (optimised to WebP)
docs/CONTENT_INVENTORY.md   Audit of the existing website, and items awaiting client confirmation
```

Content lives in `src/data/`. Edit those files to change text, add announcements or update results.
You don't need to change any components.

## Enquiry form

The form validates on the client and is configured through environment variables (copy `.env.example` to `.env`):

| `VITE_ENQUIRY_MODE` | Behaviour |
| --- | --- |
| `disabled` *(default)* | Validates, then tells the user plainly that the enquiry was **not** sent, and offers a pre-filled email and a call button. |
| `netlify` | Posts to Netlify Forms. A hidden static copy of the form in `index.html` lets Netlify detect it at deploy time. |
| `endpoint` | POSTs JSON to `VITE_ENQUIRY_ENDPOINT` (Formspree, Web3Forms, Google Apps Script, own API…). |

The form shows a success message only after the server returns a 2xx response. Failures show an error
with phone and email alternatives. A honeypot field filters basic spam bots.

**Needed for production:** choose a provider, confirm which inbox or phone receives enquiries, and add
a privacy notice if the institute requires one.

## Other configuration

- `VITE_SHOW_REVIEW_NOTES=false` hides every "To be confirmed by the institute" marker (`ConfirmNote`) in one step.
- **Canonical URL / Open Graph:** once the production domain is confirmed, add `<link rel="canonical">`
  in `index.html` and make `og:image` absolute (instructions are in an HTML comment there).
- **Netlify routing:** `public/_redirects` sends every route to `index.html` so deep links work.
  Other hosts need an equivalent SPA fallback.
- **Social links:** the Facebook and YouTube links from the old site are stored in `src/data/site.ts`
  but hidden (`social.verified: false`) until the client confirms them.
- **WhatsApp:** intentionally not added. Set `site.whatsapp` once a WhatsApp-enabled number is confirmed.

## QA performed (Phase 1)

- Tested at 360, 390, 768, 1024 and 1440 px: no horizontal overflow, no console errors, no failed requests.
- Automated interaction checks:
  - Section navigation, scroll-spy active state, Courses dropdown (mouse and keyboard, Escape),
    and the mobile menu (focus trap, scroll lock, Escape).
  - Testimonial carousel (buttons, dots, arrow keys).
  - FAQ accordion.
  - Form validation, and all three submission modes, including a simulated server error.
  - Every placeholder route and the 404 page.
- `npm run build` passes (TypeScript strict).
