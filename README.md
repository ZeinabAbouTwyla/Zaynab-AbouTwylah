<p align="center">
  <img src="banner.svg" alt="Zaynab AbouTwylah, Full Stack .NET Developer" width="100%">
</p>

A bilingual portfolio for a Full Stack .NET developer. Seven pages, thirty project case studies, plain HTML, CSS and JavaScript, served from GitHub Pages.

**Live:** https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/

<p align="center">
  <img src="https://img.shields.io/badge/-7_pages-C850C0?style=flat-square" alt="seven pages">
  <img src="https://img.shields.io/badge/-30_projects-4158D0?style=flat-square" alt="thirty projects">
  <img src="https://img.shields.io/badge/-Arabic_%2B_English-C850C0?style=flat-square" alt="Arabic and English">
  <img src="https://img.shields.io/badge/-No_framework_or_build_step-4158D0?style=flat-square" alt="no framework, no build step">
</p>

<p align="center">
  <img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/shots/tour-1-mob-en.jpg" width="240" alt="Home page on a phone">
  <img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/shots/tour-3-mob-en.jpg" width="240" alt="Project page on a phone">
</p>

<p align="center">The home page and a project page, captured on a phone.</p>

## 🧭 What it does

The work comes first. Home opens with the name and four project cards showing the live builds, the places the training came from, four featured projects and a three-phone walkthrough. Each project then has its own page: screenshots on a laptop and a phone, what it is, what it includes, the stack, and links to the live build and the source. The path through it is Home → Projects → a project page → the live build.

The rest answers the usual questions: experience, skills, certificates, two blog notes, and a contact form that opens WhatsApp with the message written. No framework, no build step, no server; the only network request is for the Latin web fonts.

## 📄 Pages

| Page | File | What it holds |
| --- | --- | --- |
| Home | `index.html` | Hero, training logos, featured work, phone tour, contact call → Projects |
| Projects | `pages/projects.html` | All thirty, filtered by type, with laptop and phone galleries → project pages |
| Project pages | `pages/project-*.html` | Gallery, about, at a glance, stack, remaining screens, next project |
| Experience | `pages/experience.html` | Timeline of training and study, with a rail that fills on scroll |
| Skills | `pages/skills.html` | Six groups, from backend .NET to tools |
| Certificates | `pages/certificates.html` | Five certificates in a viewer with arrows and keys |
| Blog | `pages/blog.html` | Two notes: the ITI internship, and Angular against TypeScript |
| Contact | `pages/contact.html` | Details, and a form that opens WhatsApp |

## 🖼️ Screens

Six of the projects; each image opens the live build.

<table>
  <tr>
    <td width="33%">
      <a href="https://zeinababoutwyla.github.io/Satr/"><img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/Satr-cover-en.jpg" alt="Satr" width="100%"></a>
      <b>Satr</b><br>Courses, lessons and a code playground.
    </td>
    <td width="33%">
      <a href="https://zeinababoutwyla.github.io/Khuzana/"><img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/Khuzana-cover-en.jpg" alt="Khuzana" width="100%"></a>
      <b>Khuzana</b><br>Fashion store with a lookbook and a cart.
    </td>
    <td width="33%">
      <a href="https://zeinababoutwyla.github.io/Manhal/"><img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/Manhal-cover-en.jpg" alt="Manhal" width="100%"></a>
      <b>Manhal</b><br>Course marketplace, browsed by category.
    </td>
  </tr>
  <tr>
    <td width="33%">
      <a href="https://zeinababoutwyla.github.io/Fasli/"><img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/Fasli-cover-en.jpg" alt="Fasli" width="100%"></a>
      <b>Fasli</b><br>Classes by grade, lessons, student login.
    </td>
    <td width="33%">
      <a href="https://zeinababoutwyla.github.io/Rawafed-School/"><img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/Rawafed-School-cover.jpg" alt="Rawafed School" width="100%"></a>
      <b>Rawafed School</b><br>A multi-page school site in Arabic.
    </td>
    <td width="33%">
      <a href="https://zeinababoutwyla.github.io/flight-booking-website/"><img src="https://zeinababoutwyla.github.io/Zaynab-AbouTwylah/assets/projects/flight-cover.png" alt="BlueSky Airways" width="100%"></a>
      <b>BlueSky Airways</b><br>Flight booking in five steps, two languages.
    </td>
  </tr>
</table>

## 🎨 Design language

<p align="center">
  <img src="https://img.shields.io/badge/background-%230D0B1E-0D0B1E?style=flat-square" alt="background #0D0B1E"><img src="https://img.shields.io/badge/surface-%2313102A-13102A?style=flat-square" alt="surface #13102A"><img src="https://img.shields.io/badge/card-%231A1730-1A1730?style=flat-square" alt="card #1A1730"><img src="https://img.shields.io/badge/pink-%23C850C0-C850C0?style=flat-square" alt="pink #C850C0"><img src="https://img.shields.io/badge/blue-%234158D0-4158D0?style=flat-square" alt="blue #4158D0"><img src="https://img.shields.io/badge/text-%23FFFFFF-FFFFFF?style=flat-square" alt="text #FFFFFF"><img src="https://img.shields.io/badge/glass_5%25-%23191729-191729?style=flat-square" alt="glass 5% white on the background"><img src="https://img.shields.io/badge/text_55%25-%2392919A-92919A?style=flat-square" alt="secondary text, 55% white on the background">
</p>

<p align="center">The tokens, from <code>css/variables.css</code>. The last two are white flattened onto the background.</p>

| Element | Value |
| --- | --- |
| Background | `#0D0B1E` with a pink and a blue radial blob behind it |
| Surfaces | glass: white at 5% fill and 12% border, `backdrop-filter: blur(18px)` |
| Accents | pink `#C850C0`, blue `#4158D0`, `linear-gradient(90deg, #C850C0, #4158D0)` |
| Text | white, then 55% and 30% for secondary and muted |
| Type | Bricolage Grotesque 800 for headings, Caveat 700 for the handwritten kickers, Space Grotesk for the UI, Inter 16px and 1.7 for copy |
| Arabic | El Messiri 700 and IBM Plex Sans Arabic 400 and 500, self-hosted woff2, aliased by `unicode-range` so Latin keeps its own faces |

Two details carry the look: a pink band behind the lower half of the highlighted word in a heading (`.hl`), and one background layer of blobs repeating every 1600px, so scrolling never shows a seam. Radii run 8, 14 and 20px plus a pill; the layout responds at 1100, 960, 900, 860, 768, 760, 640, 560 and 520px.

## ✨ Motion

- Cards arrive tilted 9 degrees on X and 7 on Y, 42px low and faded, and flatten as they reach their place, driven by scroll position rather than a timer.
- The hero cards change every 30 seconds with a 0.9 second crossfade, each one 800ms after the card before it, the next image loading in a hidden layer so a card is never blank.
- The footer bubbles pop when tapped. All of it respects `prefers-reduced-motion`.

## 🛠️ How it is built

- **Language.** `js/i18n.js` holds the Arabic dictionary; English lives in the HTML. It walks the text nodes, sets `dir="rtl"`, and reads the saved choice from `localStorage` (`zp_lang`) before paint, so the page never flashes the wrong way. Screenshots follow it: `*-en.jpg` in English, the Arabic captures otherwise.
- **Hero.** `js/heroshots.js`, the rotation above.
- **Galleries and filters.** `js/gallery.js`, `js/projfilter.js` (type filter, kept in the URL hash), `js/certviewer.js`.
- **Everything else.** `js/scrollfx.js` for the tilt, `js/main.js` for the reveal and favicon, then `tour`, `progress`, `footer`, `contact` and `navbar`.

## 🗂️ Structure

```
index.html
pages/          six inner pages, thirty project pages
css/            tokens, reset, layout, glass, Arabic fonts, page sheets
js/             the scripts above
assets/
  projects/     covers, and shots/: laptop and phone captures per project
  images/       the navbar and hero portrait
  logos/        training and university logos
  certs/        certificate images
  fonts/        Arabic woff2
  cv/           the CV PDF
  favicon/      the ZA monogram, SVG and PNG
```

The screenshots in `assets/projects/shots` are captures of each project's own site at laptop and phone widths, in the language of the interface they show. The galleries, the project pages and the hero all read from that folder.

## ▶️ Run it locally

```bash
git clone https://github.com/ZeinabAbouTwyla/Zaynab-AbouTwylah.git
cd Zaynab-AbouTwylah
python3 -m http.server 8000
```

Open `http://localhost:8000`, or `index.html` directly; there is nothing to compile.

## 🚀 Deploy

Pages serves `main` from the repository root, so a push is the deploy.

## 📦 All thirty

| Project | What it is | Type |
| --- | --- | --- |
| [Rewaq](https://zeinababoutwyla.github.io/rewaq-cafe-menu/) | Café menu page | Food & cafés |
| [Loqma](https://zeinababoutwyla.github.io/Loqma-site/) | Sweets shop with a WhatsApp box builder | Food & cafés, Shops & e-commerce |
| [Wamd](https://zeinababoutwyla.github.io/wamd-agency/) | Content agency website | Landing pages, Business & services |
| [Wedding Invitation](https://zeinababoutwyla.github.io/wedding-invitation2/) | Wedding e-invitation with a countdown | Portfolios & personal |
| [Tala](https://zeinababoutwyla.github.io/tala-bags-landing-page/) | Leather bags landing page | Landing pages, Shops & e-commerce |
| [Rooted](https://zeinababoutwyla.github.io/rooted-salad-landing-page/) | Salad bowls landing page | Landing pages, Food & cafés |
| [PULP](https://zeinababoutwyla.github.io/pulp-juice-bar/) | Juice bar with a 3D cup | Food & cafés, Shops & e-commerce |
| [Daw](https://zeinababoutwyla.github.io/Daw/) | Photographer visual stories | Landing pages, Portfolios & personal |
| [Hayn](https://zeinababoutwyla.github.io/Hayn/) | Furniture and home decor | Landing pages, Shops & e-commerce |
| [Masahati](https://zeinababoutwyla.github.io/Masahati/) | Customizable personal page | Portfolios & personal |
| [Rayhan](https://zeinababoutwyla.github.io/Rayhan/) | Plant-based skincare store | Shops & e-commerce |
| [Khuzana](https://zeinababoutwyla.github.io/Khuzana/) | Women's fashion online store | Shops & e-commerce |
| [Fasli](https://zeinababoutwyla.github.io/Fasli/) | Student learning platform | Courses & education |
| [Manhal](https://zeinababoutwyla.github.io/Manhal/) | Online courses platform | Courses & education |
| [Mawa](https://zeinababoutwyla.github.io/Mawa/) | Countryside retreat website | Landing pages, Business & services |
| [Dawra](https://zeinababoutwyla.github.io/Dawra/) | Pizza restaurant website | Landing pages, Food & cafés |
| [Rawafed School](https://zeinababoutwyla.github.io/Rawafed-School/) | Multi-page school website | Courses & education |
| [Madar](https://zeinababoutwyla.github.io/Madar-/) | Fitness club website | Landing pages, Business & services |
| [Forna](https://zeinababoutwyla.github.io/Forna/) | Bakery website | Landing pages, Food & cafés |
| [Bab Halab](https://zeinababoutwyla.github.io/Bab-Halab/) | Syrian restaurant website | Landing pages, Food & cafés |
| [Ghosn](https://zeinababoutwyla.github.io/Ghosn/) | Flower shop landing page | Landing pages, Shops & e-commerce |
| [Nada](https://zeinababoutwyla.github.io/Nada-brand-/) | Skincare brand landing page | Landing pages, Shops & e-commerce |
| [Satr](https://zeinababoutwyla.github.io/Satr/) | Learn programming line by line | Courses & education |
| [Salma Anwar](https://zeinababoutwyla.github.io/Protfolio-Graphic-designer-/) | Graphic designer portfolio | Portfolios & personal |
| [Laffa](https://zeinababoutwyla.github.io/laffa-streetwear-landing-page-/) | Streetwear brand landing page | Landing pages, Shops & e-commerce |
| [Smile Care](https://zeinababoutwyla.github.io/smile-care-clinic/) | Dental clinic landing page | Landing pages, Business & services |
| [El-Dekka Café](https://zeinababoutwyla.github.io/cafe-landing-page-/) | Specialty coffee landing page | Landing pages, Food & cafés |
| [FitZone Gym](https://zeinababoutwyla.github.io/FitZone-Gym/) | Gym landing page | Landing pages, Business & services |
| [BlueSky Airways](https://zeinababoutwyla.github.io/flight-booking-website/) | Flight booking website | Business & services |
| [Watch Store](https://zeinababoutwyla.github.io/ecommerce-store/) | Watch store with a shopping cart | Shops & e-commerce |

Each has a case page in `pages/` with screenshots, details and its source link.
