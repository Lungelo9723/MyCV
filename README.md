# Lungelo Mhlongo — Portfolio

Personal portfolio for my HyperionDev Graduate Programme application, built with **React** and **Vite**.

**Live site:** https://lungelo9723.github.io/MyCV/

## Sections
About · Skills · Projects · Education & Certificates · Experience · Career Goals · Contact, plus a downloadable CV.

## Run locally
```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
```

## Editing content
All text lives in `src/data.js` (profile, skills, projects, education, certificates, experience, goals). Styling is in `src/styles.css`; layout is in `src/App.jsx`.

## Deployment
Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions** (one-time setup).
