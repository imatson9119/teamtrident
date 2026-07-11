# Team Trident website

A modern, responsive redesign of [teamtrident.com](https://teamtrident.com/) that preserves the original site's content, navigation, contact paths, and employer/jobseeker journeys while replacing its visual system and front-end implementation.

## Live site

[imatson9119.github.io/teamtrident](https://imatson9119.github.io/teamtrident/)

## Local development

```bash
cd website
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

The Vite base path is `/teamtrident/` so the production artifact works at the GitHub Pages project URL.

## Project notes

- Authentic photography and brand assets were retained from the source website.
- Employer, jobseeker, jobs, search, privacy, contact, social, and resource links hand off to the existing live Team Trident services.
- The existing jobs system and contact forms were not reimplemented as fake static experiences.
- Visual and interaction QA evidence is documented in [website/design-qa.md](website/design-qa.md).

## Deployment

Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/deploy-pages.yml`, builds the Vite app from `website/`, and deploys `website/dist` to GitHub Pages.
