# Academic Portfolio — MD. Miraz Hossain

A clean, responsive static academic portfolio built with React + Vite for prospective Master's/Ph.D. supervisors and graduate admissions committees.

## Quick Customization

All profile information, research interests, projects, publications, peer review service, experience, education, and skills live in one file:

- `src/data/data.js` — Edit text, add/remove projects, or fill in your `GitHub`, `ORCID`, and `ResearchGate` URLs in `profile.socialLinks`.
- `public/assets/cv.pdf` — Replace with your latest Academic CV PDF anytime.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Free Deployment

- **GitHub Pages:** Push to `main` on `<username>.github.io` and enable **Settings → Pages → Source: GitHub Actions** (`.github/workflows/deploy.yml` is preconfigured). If using a project subpath (`<username>.github.io/<repo>/`), update `base` in `vite.config.js` to `'/<repo>/'`.
- **Cloudflare Pages / Vercel:** Connect the repository with build command `npm run build` and output directory `dist`.
