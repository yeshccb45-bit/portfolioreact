# Yeshwanth C — Portfolio

A responsive, single-page developer portfolio built with React and Vite.

## Features

- Portfolio sections for about, résumé, education, skills, projects, experience, certifications, and contact.
- Responsive navigation, section highlights, and project category filters.
- Light theme by default, with a dark-mode toggle and saved preference.
- Certificate image previews with a viewport-fitted modal, backdrop dismissal, and Escape-key support.
- Copy-email action, résumé viewing and download, and existing social and project links.
- Accessible keyboard focus, reduced-motion support, and responsive layouts.

## Tech stack

- React 19
- Vite 8
- CSS design tokens and component styles

## Getting started

```sh
npm install
npm run dev
```

## Quality checks

```sh
npm run build
npm run lint
```

Use `npm run preview` to serve the production build locally after building.

## Portfolio assets and content

- Personal details, navigation, project data, and certificate metadata are maintained in `src/data/portfolioData.js`.
- Profile and certificate images are stored in `src/assets/`.
- The résumé PDF is served from `public/resume.pdf`.
