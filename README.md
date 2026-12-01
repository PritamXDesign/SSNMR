# Sanmat School of Nursing & Medical Research (SSNMR)

Official website for **Sanmat School of Nursing & Medical Research**, Dumka, Jharkhand — offering **ANM**, **GNM**, and **B.Sc. Nursing** programs.

## Pages

- `index.html` — Home page (hero, admission banner, interactive program explorer, About Us, leadership messages carousel, FAQs)
- `about.html` — Institution overview, mission, vision, and partner affiliations
- `courses.html` — Detailed curriculum & program information (ANM, GNM, B.Sc. Nursing)
- `admission.html` — Admission process, eligibility, fee structure, and scholarship details
- `admission-form.html` — Multi-step online admission application form with math verification
- `facilities.html` — Campus, labs, library, clinical training, and hostel facilities
- `gallery.html` — Campus & event photo gallery
- `contact.html` — Contact details, campus location, and inquiry form

## Features & Architecture

- **Modern Institutional UI:** Modular CSS (`Global.css`, `Layout.css`, `Components.css`, plus page-specific stylesheets) with a cohesive navy, maroon, and gold design system, frosted sticky navigation, and responsive layouts across mobile (`375px`), tablet (`768px`), laptop (`1280px`), and desktop (`1920px+`).
- **SEO, GEO & AEO Ready:** Optimized titles, meta descriptions, canonical URLs, Open Graph / Twitter metadata, `sitemap.xml`, `robots.txt`, and JSON-LD structured data (`CollegeOrUniversity`, `FAQPage`, `Course`, and `BreadcrumbList`).
- **Performance & Accessibility:** Optimized WebP media (`media/`), LCP hero image preloading, deferred non-blocking scripts (`script.js`, `admission-form.js`), semantic `<main>` landmarks, single `<h1>` per page, keyboard `:focus-visible` states, and `prefers-reduced-motion` support.
- **Forms & Backend:** Configured for Firebase Cloud Functions (`functions/`) or an optional Node/Express server (`server/`).

## Local Development

Serve the static site locally with any HTTP server:

```bash
python3 -m http.server 8090
```

Then open [http://localhost:8090](http://localhost:8090) in your browser.

## Production Configuration & Deployment

> **Note:** Public repository files use placeholder values for Firebase and form endpoints.

1. **Firebase Setup:** Add your project credentials in `firebase-init.js` and `.firebaserc` (see [`FIREBASE.md`](./FIREBASE.md)).
2. **Form Endpoints:** Update the `action` attributes in `contact.html` and `admission-form.html` to point to your deployed Cloud Functions or `/api/*` Express backend.
3. **Static Hosting:** Upload the root static files (`*.html`, `*.css`, `*.js`, `media/`, `Assets/`, `sitemap.xml`, `robots.txt`) to your hosting provider and submit `sitemap.xml` in Google Search Console.
