# Travel agency.

A search-first landing page for a fictional travel agency. The flight search panel is the first thing on the page, and everything under it answers the question it asks: airlines, hotels, deals and the booking path.

**Live demo:** https://travel.saiff.cyou

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 3
- Static export, deployed on Cloudflare Pages

## What's inside

- Flight search panel with an airport field (type-ahead), date fields and a trip-type switch
- Airline carousel, hotel showcase and a deals grid built from typed data files
- Booking modal that opens with the search filled in
- Nav, footer and section reveals shared across the page

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the static site to `out/`.

## Note

A concept project: the agency, fares, hotels and reviews are fictional. Built to show layout, interaction and front-end work.
