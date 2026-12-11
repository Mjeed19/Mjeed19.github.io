# Abdulmajeed Aljuhani, portfolio

Personal site in English and Arabic: https://mjeed19.github.io

## Editing

- **Text and links:** Pages CMS (https://app.pagescms.org), signed in with GitHub. Every field is described in `.pages.yml`.
- **Publishing:** every change to `main` rebuilds and publishes the site through GitHub Actions in about a minute (`.github/workflows/deploy.yml`). If a change would break the page (a missing image, an unreadable file), the build stops and the live site keeps its last good version.

## Structure

```
content/            the text of the site (edited in Pages CMS)
  en.json           English page
  ar.json           Arabic page
  settings.json     photo, CV, phone, email, links, visitor counter
public/             copied as is: img/, fonts/, files/
src/
  templates/        the HTML, one file per part of the page
    page.mjs        head and the order of the sections
    sections/       header, hero, projects, experience, skills, education, contact, footer, panels
    i18n.mjs        interface words in English and Arabic
    helpers.mjs     escaping, links, rolling labels
    icons.mjs       inline icons
    profile.mjs     phone, WhatsApp and handles worked out from settings
  styles/           CSS, joined in number order (01-base … 13-responsive, which stays last)
  scripts/          JavaScript modules, joined in import order from main.js
    vendor/         Lenis smooth scrolling (MIT)
  build/            joins styles and scripts, checks content
build.mjs           builds dist/ (no packages needed)
```

Each page is one HTML file with its styles and script inside, so a visit needs no extra requests before it can show the page.

## Building locally

```
node build.mjs               # the real site, into dist/
PREVIEW=1 node build.mjs     # preview version (no downloads, counter off)
```

Open `dist/index.html` through any local server, for example `npx serve dist`.

Fonts: Archivo and Alexandria, SIL Open Font License (see `public/fonts`).
