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
