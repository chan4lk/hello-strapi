# Next.js + Strapi Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a sample landing page with Next.js (static export) powered by Strapi Cloud (free tier) as headless CMS.

**Architecture:** Monorepo with `backend/` (Strapi v5, SQLite) and `frontend/` (Next.js App Router, Tailwind CSS). Strapi serves content via REST API. Next.js fetches at build time and outputs static HTML.

**Tech Stack:** Strapi v5, Next.js (App Router), TypeScript, Tailwind CSS, Vitest, React Testing Library

---

## File Structure

```text
hello-strapi/
├── backend/                        # Strapi v5 (scaffolded, not hand-written)
├── frontend/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with Tailwind, Inter font
│   │   └── page.tsx                # Home page — fetches all content, renders sections
│   ├── components/
│   │   ├── Hero.tsx                # Hero section component
│   │   ├── Features.tsx            # Features grid component
│   │   └── Footer.tsx              # Footer component
│   ├── lib/
│   │   ├── strapi.ts              # Strapi fetch helper + response types
│   │   └── types.ts               # Shared TypeScript types for content
│   ├── __tests__/
│   │   ├── Hero.test.tsx           # Hero rendering test
│   │   ├── Features.test.tsx       # Features rendering test
│   │   └── Footer.test.tsx         # Footer rendering test
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── vitest.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   ├── .env.local                  # NEXT_PUBLIC_STRAPI_URL
│   └── .env.example                # Template for .env.local
└── docs/
```

---

### Task 1: Scaffold Strapi Backend

**Files:**
- Create: `backend/` (entire Strapi project via CLI)

- [ ] **Step 1: Scaffold Strapi project**

```bash
cd /Users/chandima/repos/hello-strapi
npx create-strapi@latest backend --no-run --use-npm --skip-cloud --no-git-init --ts
```

Select defaults when prompted (SQLite database).

- [ ] **Step 2: Verify Strapi project structure**

```bash
ls backend/src
```

Expected: `admin`, `api`, `index.ts` (or similar Strapi v5 structure).

- [ ] **Step 3: Commit**

```bash
git add backend/
git commit -m "scaffold: add Strapi v5 backend project"
```

---

### Task 2: Scaffold Next.js Frontend with Tailwind

**Files:**
- Create: `frontend/` (entire Next.js project via CLI)

- [ ] **Step 1: Scaffold Next.js project**

```bash
cd /Users/chandima/repos/hello-strapi
npx create-next-app@latest frontend \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --no-src-dir \
  --no-import-alias \
  --no-turbopack \
  --no-git
```

- [ ] **Step 2: Configure static export**

Edit `frontend/next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
```

- [ ] **Step 3: Add environment variable template**

Create `frontend/.env.example`:

```text
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

Create `frontend/.env.local`:

```text
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

- [ ] **Step 4: Verify the frontend builds**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm run build
```

Expected: Build succeeds, `out/` directory is created.

- [ ] **Step 5: Commit**

```bash
cd /Users/chandima/repos/hello-strapi
git add frontend/
git commit -m "scaffold: add Next.js frontend with Tailwind and static export"
```

---

### Task 3: Add Testing Infrastructure

**Files:**
- Modify: `frontend/package.json` (add dev dependencies + test script)
- Create: `frontend/vitest.config.ts`

- [ ] **Step 1: Install test dependencies**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 2: Create Vitest config**

Create `frontend/vitest.config.ts`:

```typescript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: [],
    include: ["__tests__/**/*.test.{ts,tsx}"],
  },
});
```

- [ ] **Step 3: Add test script to package.json**

In `frontend/package.json`, add to `"scripts"`:

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 4: Verify vitest runs (no tests yet)**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: "No test files found" or similar (no error).

- [ ] **Step 5: Commit**

```bash
cd /Users/chandima/repos/hello-strapi
git add frontend/package.json frontend/package-lock.json frontend/vitest.config.ts
git commit -m "chore: add vitest and testing library to frontend"
```

---

### Task 4: Create TypeScript Types and Strapi Helper

**Files:**
- Create: `frontend/lib/types.ts`
- Create: `frontend/lib/strapi.ts`

- [ ] **Step 1: Create shared types**

Create `frontend/lib/types.ts`:

```typescript
export interface HomepageData {
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  heroButtonLink: string;
}

export interface FeatureData {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface FooterData {
  text: string;
}
```

- [ ] **Step 2: Create Strapi fetch helper**

Create `frontend/lib/strapi.ts`:

```typescript
import { HomepageData, FeatureData, FooterData } from "./types";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

interface StrapiSingleResponse<T> {
  data: T;
}

interface StrapiCollectionResponse<T> {
  data: T[];
}

async function fetchFromStrapi<T>(path: string): Promise<T> {
  const res = await fetch(`${STRAPI_URL}/api${path}`);
  if (!res.ok) {
    throw new Error(`Strapi API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getHomepage(): Promise<HomepageData> {
  const res = await fetchFromStrapi<StrapiSingleResponse<HomepageData>>(
    "/homepage"
  );
  return res.data;
}

export async function getFeatures(): Promise<FeatureData[]> {
  const res = await fetchFromStrapi<StrapiCollectionResponse<FeatureData>>(
    "/features"
  );
  return res.data;
}

export async function getFooter(): Promise<FooterData> {
  const res = await fetchFromStrapi<StrapiSingleResponse<FooterData>>(
    "/footer"
  );
  return res.data;
}
```

- [ ] **Step 3: Commit**

```bash
cd /Users/chandima/repos/hello-strapi
git add frontend/lib/
git commit -m "feat: add TypeScript types and Strapi API helper"
```

---

### Task 5: Build Hero Component (TDD)

**Files:**
- Create: `frontend/__tests__/Hero.test.tsx`
- Create: `frontend/components/Hero.tsx`

- [ ] **Step 1: Write the failing test**

Create `frontend/__tests__/Hero.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Hero from "../components/Hero";

const mockData = {
  heroTitle: "Welcome to Our Site",
  heroSubtitle: "Build something amazing",
  heroButtonText: "Get Started",
  heroButtonLink: "https://example.com",
};

test("renders hero title and subtitle", () => {
  render(<Hero data={mockData} />);
  expect(screen.getByText("Welcome to Our Site")).toBeDefined();
  expect(screen.getByText("Build something amazing")).toBeDefined();
});

test("renders CTA button with correct link", () => {
  render(<Hero data={mockData} />);
  const link = screen.getByRole("link", { name: "Get Started" });
  expect(link).toBeDefined();
  expect(link.getAttribute("href")).toBe("https://example.com");
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: FAIL — `Cannot find module '../components/Hero'`

- [ ] **Step 3: Write minimal implementation**

Create `frontend/components/Hero.tsx`:

```tsx
import { HomepageData } from "../lib/types";

export default function Hero({ data }: { data: HomepageData }) {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-blue-600 to-indigo-700 text-white px-6 text-center">
      <h1 className="text-5xl font-bold mb-4">{data.heroTitle}</h1>
      <p className="text-xl text-blue-100 mb-8 max-w-2xl">
        {data.heroSubtitle}
      </p>
      <a
        href={data.heroButtonLink}
        className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
      >
        {data.heroButtonText}
      </a>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: All Hero tests PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/chandima/repos/hello-strapi
git add frontend/__tests__/Hero.test.tsx frontend/components/Hero.tsx
git commit -m "feat: add Hero component with tests"
```

---

### Task 6: Build Features Component (TDD)

**Files:**
- Create: `frontend/__tests__/Features.test.tsx`
- Create: `frontend/components/Features.tsx`

- [ ] **Step 1: Write the failing test**

Create `frontend/__tests__/Features.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Features from "../components/Features";

const mockData = [
  { id: 1, title: "Fast", description: "Lightning fast performance", icon: "⚡" },
  { id: 2, title: "Secure", description: "Enterprise-grade security", icon: "🔒" },
  { id: 3, title: "Simple", description: "Easy to get started", icon: "✨" },
];

test("renders all feature cards", () => {
  render(<Features data={mockData} />);
  expect(screen.getByText("Fast")).toBeDefined();
  expect(screen.getByText("Secure")).toBeDefined();
  expect(screen.getByText("Simple")).toBeDefined();
});

test("renders feature descriptions", () => {
  render(<Features data={mockData} />);
  expect(screen.getByText("Lightning fast performance")).toBeDefined();
  expect(screen.getByText("Enterprise-grade security")).toBeDefined();
});

test("renders feature icons", () => {
  render(<Features data={mockData} />);
  expect(screen.getByText("⚡")).toBeDefined();
  expect(screen.getByText("🔒")).toBeDefined();
  expect(screen.getByText("✨")).toBeDefined();
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: FAIL — `Cannot find module '../components/Features'`

- [ ] **Step 3: Write minimal implementation**

Create `frontend/components/Features.tsx`:

```tsx
import { FeatureData } from "../lib/types";

export default function Features({ data }: { data: FeatureData[] }) {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
        Features
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {data.map((feature) => (
          <div
            key={feature.id}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <span className="text-4xl mb-4 block">{feature.icon}</span>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: All Features tests PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/chandima/repos/hello-strapi
git add frontend/__tests__/Features.test.tsx frontend/components/Features.tsx
git commit -m "feat: add Features component with tests"
```

---

### Task 7: Build Footer Component (TDD)

**Files:**
- Create: `frontend/__tests__/Footer.test.tsx`
- Create: `frontend/components/Footer.tsx`

- [ ] **Step 1: Write the failing test**

Create `frontend/__tests__/Footer.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Footer from "../components/Footer";

const mockData = { text: "© 2026 Hello Strapi. All rights reserved." };

test("renders footer text", () => {
  render(<Footer data={mockData} />);
  expect(
    screen.getByText("© 2026 Hello Strapi. All rights reserved.")
  ).toBeDefined();
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: FAIL — `Cannot find module '../components/Footer'`

- [ ] **Step 3: Write minimal implementation**

Create `frontend/components/Footer.tsx`:

```tsx
import { FooterData } from "../lib/types";

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="py-8 px-6 bg-gray-900 text-gray-400 text-center text-sm">
      <p>{data.text}</p>
    </footer>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: All Footer tests PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/chandima/repos/hello-strapi
git add frontend/__tests__/Footer.test.tsx frontend/components/Footer.tsx
git commit -m "feat: add Footer component with tests"
```

---

### Task 8: Wire Up the Main Page and Layout

**Files:**
- Modify: `frontend/app/layout.tsx`
- Modify: `frontend/app/page.tsx`

- [ ] **Step 1: Update root layout**

Replace `frontend/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hello Strapi",
  description: "A sample landing page powered by Strapi and Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Create the home page with Strapi data fetching**

Replace `frontend/app/page.tsx` with:

```tsx
import Hero from "../components/Hero";
import Features from "../components/Features";
import Footer from "../components/Footer";
import { getHomepage, getFeatures, getFooter } from "../lib/strapi";
import { HomepageData, FeatureData, FooterData } from "../lib/types";

const fallbackHomepage: HomepageData = {
  heroTitle: "Welcome to Hello Strapi",
  heroSubtitle:
    "A sample landing page powered by Strapi CMS and Next.js. Connect your Strapi instance to see live content.",
  heroButtonText: "Learn More",
  heroButtonLink: "https://strapi.io",
};

const fallbackFeatures: FeatureData[] = [
  {
    id: 1,
    title: "Headless CMS",
    description: "Manage your content with Strapi's intuitive admin panel.",
    icon: "📝",
  },
  {
    id: 2,
    title: "Static Export",
    description: "Deploy anywhere as static HTML — no server required.",
    icon: "🚀",
  },
  {
    id: 3,
    title: "Type Safe",
    description: "Full TypeScript support from CMS to frontend.",
    icon: "🔒",
  },
];

const fallbackFooter: FooterData = {
  text: "© 2026 Hello Strapi. All rights reserved.",
};

export default async function Home() {
  let homepage = fallbackHomepage;
  let features = fallbackFeatures;
  let footer = fallbackFooter;

  try {
    homepage = await getHomepage();
  } catch {
    // Use fallback
  }

  try {
    features = await getFeatures();
  } catch {
    // Use fallback
  }

  try {
    footer = await getFooter();
  } catch {
    // Use fallback
  }

  return (
    <main>
      <Hero data={homepage} />
      <Features data={features} />
      <Footer data={footer} />
    </main>
  );
}
```

- [ ] **Step 3: Build and verify**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm run build
```

Expected: Build succeeds. The `out/` directory contains `index.html`. The build uses fallback data since Strapi isn't running.

- [ ] **Step 4: Run all tests**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: All tests pass.

- [ ] **Step 5: Commit**

```bash
cd /Users/chandima/repos/hello-strapi
git add frontend/app/layout.tsx frontend/app/page.tsx
git commit -m "feat: wire up main page with Strapi data fetching and fallbacks"
```

---

### Task 9: Set Up Strapi Content Types and Permissions

This task is a **manual walkthrough** — the user performs these steps in the Strapi admin panel.

- [ ] **Step 1: Start Strapi locally**

```bash
cd /Users/chandima/repos/hello-strapi/backend
npm run develop
```

This opens the admin panel at `http://localhost:1337/admin`. Create your admin account on first run.

- [ ] **Step 2: Create Single Type — Homepage**

1. Go to Content-Type Builder
2. Click "Create new single type"
3. Display name: `Homepage`
4. Add fields:
   - `heroTitle` — Text (Short text)
   - `heroSubtitle` — Text (Short text)
   - `heroButtonText` — Text (Short text)
   - `heroButtonLink` — Text (Short text)
5. Click Save

- [ ] **Step 3: Create Collection Type — Feature**

1. Click "Create new collection type"
2. Display name: `Feature`
3. Add fields:
   - `title` — Text (Short text)
   - `description` — Text (Long text)
   - `icon` — Text (Short text)
4. Click Save

- [ ] **Step 4: Create Single Type — Footer**

1. Click "Create new single type"
2. Display name: `Footer`
3. Add fields:
   - `text` — Text (Short text)
4. Click Save

- [ ] **Step 5: Add sample content**

1. Go to Content Manager > Homepage, fill in:
   - heroTitle: `Welcome to Hello Strapi`
   - heroSubtitle: `A landing page powered by Strapi and Next.js`
   - heroButtonText: `Get Started`
   - heroButtonLink: `https://strapi.io`
   - Click **Publish**

2. Go to Content Manager > Feature, create 3 entries:
   - `⚡ | Fast | Lightning fast performance` — Publish
   - `🔒 | Secure | Enterprise-grade security` — Publish
   - `✨ | Simple | Easy to get started` — Publish

3. Go to Content Manager > Footer, fill in:
   - text: `© 2026 Hello Strapi. All rights reserved.`
   - Click **Publish**

- [ ] **Step 6: Enable public API access**

1. Go to Settings > Users & Permissions > Roles > Public
2. Under Homepage: check `find`
3. Under Feature: check `find`
4. Under Footer: check `find`
5. Click Save

- [ ] **Step 7: Verify API endpoints**

```bash
curl http://localhost:1337/api/homepage
curl http://localhost:1337/api/features
curl http://localhost:1337/api/footer
```

Expected: JSON responses with the content you entered.

- [ ] **Step 8: Commit Strapi schema changes**

Strapi saves content type schemas to `backend/src/api/`. Commit those:

```bash
cd /Users/chandima/repos/hello-strapi
git add backend/src/api/
git commit -m "feat: add Homepage, Feature, Footer content type schemas"
```

---

### Task 10: Integration Test — Full Build with Live Strapi

- [ ] **Step 1: Start Strapi (if not already running)**

```bash
cd /Users/chandima/repos/hello-strapi/backend
npm run develop
```

- [ ] **Step 2: Build frontend against local Strapi**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337 npm run build
```

Expected: Build succeeds, fetches live data from Strapi.

- [ ] **Step 3: Verify the static output**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npx serve out
```

Open `http://localhost:3000` in a browser. Verify:
- Hero shows the title, subtitle, and CTA button from Strapi
- Features grid shows the 3 feature cards
- Footer shows the copyright text

- [ ] **Step 4: Run all tests one final time**

```bash
cd /Users/chandima/repos/hello-strapi/frontend
npm test
```

Expected: All tests pass.

- [ ] **Step 5: Final commit (if any cleanup needed)**

```bash
cd /Users/chandima/repos/hello-strapi
git status
```

Commit any remaining changes.
