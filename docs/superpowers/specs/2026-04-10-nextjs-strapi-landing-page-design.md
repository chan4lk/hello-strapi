# Next.js + Strapi Landing Page Design

## Overview

A sample landing page powered by Strapi (free tier on Strapi Cloud) as the headless CMS and Next.js as the frontend, statically exported for hosting anywhere.

## Goals

- Test Strapi Cloud free tier as a content backend
- Build a minimal landing page with dynamic sections (Hero, Features, Footer)
- Static export — no runtime server required

## Architecture

```
hello-strapi/
├── backend/          # Strapi v5 project (deployed to Strapi Cloud)
│   └── (scaffolded via create-strapi-app)
└── frontend/         # Next.js App Router + Tailwind CSS (static export)
    ├── app/
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── Hero.tsx
    │   ├── Features.tsx
    │   └── Footer.tsx
    ├── lib/
    │   └── strapi.ts      # API helper for fetching from Strapi
    ├── next.config.ts
    ├── tailwind.config.ts
    └── .env.local
```

### Data Flow

```
[Strapi Cloud REST API]
        ↓ (build-time fetch)
[next build] → static HTML in frontend/out/
        ↓
[Host anywhere: GitHub Pages, Netlify, S3, etc.]
```

## Strapi Content Types

### Single Type: Homepage

| Field           | Type       | Description             |
|-----------------|------------|-------------------------|
| heroTitle       | Text       | Main headline           |
| heroSubtitle    | Text       | Supporting text          |
| heroButtonText  | Text       | CTA button label         |
| heroButtonLink  | Text       | CTA button URL           |

REST endpoint: `GET /api/homepage`

### Collection Type: Feature

| Field       | Type        | Description              |
|-------------|-------------|--------------------------|
| title       | Text        | Feature name             |
| description | Text (long) | Feature description      |
| icon        | Text        | Icon identifier (emoji)  |

REST endpoint: `GET /api/features`

### Single Type: Footer

| Field | Type | Description              |
|-------|------|--------------------------|
| text  | Text | Copyright / footer text  |

REST endpoint: `GET /api/footer`

## Next.js Frontend

### Configuration

- **App Router** (app/ directory)
- **Static export**: `output: 'export'` in `next.config.ts`
- **Tailwind CSS** for styling
- **Environment variable**: `NEXT_PUBLIC_STRAPI_URL` — Strapi Cloud base URL

### Page Structure

Single page (`app/page.tsx`) that fetches all content at build time:

```typescript
// Pseudocode
const homepage = await fetch(`${STRAPI_URL}/api/homepage`);
const features = await fetch(`${STRAPI_URL}/api/features`);
const footer = await fetch(`${STRAPI_URL}/api/footer`);
```

Server Components run during `next build`, producing static HTML.

### Components

- **Hero** — displays heroTitle, heroSubtitle, CTA button
- **Features** — grid of feature cards with icon, title, description
- **Footer** — simple footer with text

### Styling

Tailwind CSS with a clean, minimal design. Dark/light mode not required for this sample.

## Strapi Setup

1. Scaffold Strapi project in `backend/` using `npx create-strapi-app`
2. Create content types via admin panel (or Content-Type Builder)
3. Add sample content
4. Configure API permissions: enable `find` for Homepage, Feature, Footer (public role)
5. Deploy to Strapi Cloud free tier

## Deployment

- **Strapi**: Push `backend/` to Strapi Cloud
- **Next.js**: Run `npm run build` in `frontend/`, deploy `out/` directory to any static host

## Constraints

- Strapi Cloud free tier limits: 1 project, limited API calls, SQLite database
- Static export means content updates require a rebuild of the frontend
- No server-side features (API routes, middleware, ISR) in the Next.js app
