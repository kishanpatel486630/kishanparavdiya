# Kishan Parvadiya Portfolio

React and Vite portfolio with dedicated home, portfolio, contact, and project case study pages. Vercel serves the static site from `dist` and the contact form from `api/contact.js`.

## Local development

Use Node.js 20 or newer.

```sh
npm install
npm run dev
```

The Vite server runs the frontend. To test the Vercel contact function locally, use the Vercel CLI with `vercel dev` and configure the SMTP variables below in a local `.env` file.

## Deploy to Vercel

Import the repository into Vercel. The included `vercel.json` sets the Vite framework, `npm run build` command, and `dist` output directory. Vercel detects the `api` directory as serverless functions. The build generates an individual SEO-ready static HTML entry for each project, plus `robots.txt` and `sitemap.xml`.

Set these environment variables in Vercel Project Settings for the contact form:

| Variable | Required | Purpose |
| --- | --- | --- |
| `SMTP_HOST` | Yes | SMTP server hostname |
| `SMTP_USER` | Yes | SMTP login and sender address |
| `SMTP_PASS` | Yes | SMTP password or app password |
| `SMTP_PORT` | No | Defaults to `587` |
| `SMTP_SECURE` | No | Set `true` for implicit TLS, otherwise `false` |
| `CONTACT_EMAIL` | No | Destination inbox, defaults to `SMTP_USER` |

Copy `.env.example` to `.env` for local configuration. Never commit `.env` or expose SMTP credentials in frontend code.

## Project layout

```text
api/                 Vercel serverless endpoints
contact/             Contact route HTML entry
portfolio/           Portfolio route HTML entry
project/             Project detail HTML template
public/              Static images and generated illustrations
scripts/             Build-time SEO page generation
src/components/      Shared React components
src/data/            Portfolio and case study content
src/hooks/           Reusable UI hooks
src/pages/           Route level pages
src/styles/          Global and component stylesheets
```

Update project descriptions and case study content in `src/projects.json`. Build locally with `npm run build` and preview the static output with `npm run preview`.

# kishanparavdiya
