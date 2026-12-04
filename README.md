# Viraj Prajapati — Portfolio (Next.js)

A one-page portfolio built with **Next.js (App Router, static export)**, **React**, **TypeScript** and **Tailwind CSS v4**, deployed to **GitHub Pages**.

## Edit your content

Everything (name, bio, skills, projects, experience, education, social links, accent colour) lives in **`config.ts`**. Remove a section's entries and that section and its nav link disappear automatically.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to ./out
```

## Deploy to GitHub Pages

1. Push this project to the repo `Viraj2395.github.io` on the `main` branch (replace the old Astro files).
2. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it at https://viraj2395.github.io.

If you host it in a project repo instead (e.g. `github.com/Viraj2395/portfolio`), add `basePath: "/portfolio"` to `next.config.ts`.

## Project structure

```
app/            layout.tsx (head, fonts), page.tsx (section order), globals.css
components/     Header, Hero, About, Projects, Experience, Education, Footer + shared pieces
config.ts       all site content
public/         favicon.svg, .nojekyll
```

Based on the open-source DevPortfolio template by Ryan Fitzgerald.
