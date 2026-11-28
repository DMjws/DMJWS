# JWS Wedding Website

Starter website custom-coded with Next.js App Router, TypeScript and responsive CSS. The project includes:
- Homepage based on the agreed existing-site content sections (navigation, hero, statistics, services, tracker, local SEO, portfolio, about, testimonials, FAQ, contact).
- Article listing, category filtering and article detail routes.
- Per-page metadata, canonical URLs, Open Graph, robots.txt, sitemap.xml and JSON-LD.
- Responsive navigation and WhatsApp CTA.

## Run locally
1. Install Node.js LTS (18.18+; Node 20 LTS recommended).
2. Extract this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and set values.
5. Run `npm run dev`, then open http://localhost:3000.

## Before production
- Replace all demo image paths in `src/data/site.ts` and `public/images/` with approved JWS original documentation.
- Confirm all company statistics, founding year, service areas, address, phone and package details. Demo numbers and sample testimonials must not be published without validation.
- Confirm current website URL list and implement 301 redirects for changed URLs.
- Connect Google Search Console, GA4 and GTM IDs in environment variables.
- Connect the contact form to an approved CRM/API endpoint. Current form opens WhatsApp and is not a database-backed lead form.
- Review Indonesian copy, legal pages, privacy policy and consent requirements.
- Run `npm run build` and test desktop/mobile before deployment.

## Deploy
Push the project to GitHub, import the repository into Vercel (or another Node.js host), configure environment variables, then deploy. This repository is a complete front-end website, not a configured production CMS/backend. Articles are currently managed in `src/data/articles.ts`; an admin CMS can be integrated later.

## Environment variables
See `.env.example`.
