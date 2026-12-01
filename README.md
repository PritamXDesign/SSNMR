# Sanmat School of Nursing & Medical Research (SSNMR)

Official static website for **Sanmat School of Nursing & Medical Research**, Dumka, Jharkhand — offering **ANM**, **GNM**, and **B.Sc. Nursing** programs.

## Pages

- `index.html` — Home page (hero, admission banner, interactive program explorer, About Us, leadership messages carousel, FAQs)
- `about.html` — Institution overview, mission, vision, and partner affiliations
- `admission.html` — Admission process, eligibility, fee structure, and scholarship details
- `admission-form.html` — Online admission application form
- `courses.html` — Detailed curriculum & program information (ANM, GNM, B.Sc. Nursing)
- `facilities.html` — Campus, labs, library, clinical training, and hostel facilities
- `gallery.html` — Campus & event photo gallery
- `contact.html` — Contact details, campus location, and inquiry form

## Tech Stack

- **Frontend:** Semantic HTML5, modular CSS (`Global.css`, `Layout.css`, `Components.css`, plus page-specific stylesheets), and vanilla JavaScript (`script.js`, `admission-form.js`)
- **Media:** Optimized WebP assets in `media/`
- **Forms / Backend:** Firebase Cloud Functions (`functions/`) & optional Node/Express server (`server/`)

## Local Development

Serve the static site locally with any static HTTP server:

```bash
python3 -m http.server 8090
```

Then open [http://localhost:8090](http://localhost:8090) in your browser.

## Deployment

- **Static Hosting:** Upload the root static files (`*.html`, `*.css`, `*.js`, `media/`, `Assets/`, `robots.txt`) to your hosting provider.
- **Firebase Cloud Functions:** See [`FIREBASE.md`](./FIREBASE.md) for configuring SMTP credentials and deploying `contactForm` and `admissionForm` functions.
