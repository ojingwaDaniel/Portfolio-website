# Ojingwa Daniel Nmesoma · Portfolio

A React 19 portfolio built with Create React App. It includes a filterable work archive, lazy-loaded project details, an experience timeline, an accessible contact form, and persistent light and dark themes.

Lenis smooths wheel and anchor scrolling on fine-pointer devices. Native scrolling remains available on touch devices and when reduced motion is preferred.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm start
```

Open `http://localhost:3000`. The form opens a prefilled email draft by default.

## Checks and production build

```sh
npm run lint
npm test -- --watchAll=false --runInBand
npm run build
```

## Edit the portfolio

- `src/data/profile.js` holds the bio, social links, contact details, navigation, and services.
- `src/data/skills.js` holds technology groups, self-assessed proficiency levels, and tools.
- `src/data/projects.js` holds project descriptions, screenshots, categories, and links. Screenshot names match source filenames without extensions. Optional `role` and `results` fields fill in each project detail view.
- `src/data/experience.js` holds roles and certifications.
- `src/components/` contains each section. `src/ui/` contains shared components, and `src/hooks/` contains navigation and theme behavior.
- `src/theme.css` defines design tokens and `src/index.css` applies the responsive styles. `public/index.html` holds search and social metadata.
- `public/Ojingwa_Daniel_Nmesoma_CV.docx` is the downloadable CV. Keep this filename when replacing it.
- `src/assets/` contains originals. After adding an image, install Pillow and run `python scripts/prepare-images.py`, then commit the generated WebP files.

## Contact delivery

Copy `.env.example` to `.env.local` and supply the existing EmailJS service, template, and public key. The template receives `name`, `email`, `subject`, and `message`. Keep private credentials out of CRA variables because all included `REACT_APP_*` values are browser-facing. Configure the allowed origins in EmailJS and verify delivery from the production domain.

## Deploy

1. Set `REACT_APP_SITE_URL` to the final HTTPS portfolio URL. The build uses it for canonical metadata, absolute social image URLs, and the sitemap.
2. Set the EmailJS variables on the host for direct browser submission.
3. Build with `npm run build` and publish `build/`. Netlify can use the included `_redirects` file. On other hosts, configure the generated `404.html` as the custom error document and return HTTP 404 for missing paths.
4. For a subdirectory deployment, set CRA’s `PUBLIC_URL` to the matching base path at build time.
5. Smoke-test the CV link, direct hash links, missing routes, and contact delivery on the deployed URL.
