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
