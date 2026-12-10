import type { MetadataRoute } from 'next';
import { CITY_SEO_DATA } from '@/lib/citySeoData';
import { GUIDE_CONTENT } from '@/lib/guideContent';
import { BRAND_SEO_CONTENT } from '@/lib/brandSeoContent';
import { MODEL_SEO_PAGES } from '@/lib/modelSeoPages';
import { SERVICE_LANDINGS } from '@/lib/serviceLandingContent';
import { CITY_SERVICE_PAGES } from '@/lib/cityServicePages';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.meinautoverkauf.de';

// No lastModified: we have no reliable per-page change date, and a build-time date on every URL
// teaches crawlers to ignore the field. /impressum is noindex, so it is not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/auto-bewerten`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/auto-verkaufen`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/vorteile`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/standorte`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/marken`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/modelle`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/ratgeber`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/datenschutz`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const cityPages: MetadataRoute.Sitemap = CITY_SEO_DATA.map((city) => ({
    url: `${BASE_URL}${city.path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const guidePages: MetadataRoute.Sitemap = GUIDE_CONTENT.map((guide) => ({
    url: `${BASE_URL}/ratgeber/${guide.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const brandLandingPages: MetadataRoute.Sitemap = Object.values(BRAND_SEO_CONTENT).map((brand) => ({
    url: `${BASE_URL}${brand.landing.canonicalPath}`,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const modelLandingPages: MetadataRoute.Sitemap = MODEL_SEO_PAGES.map((model) => ({
    url: `${BASE_URL}${model.canonicalPath}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const serviceLandingPages: MetadataRoute.Sitemap = SERVICE_LANDINGS.map((service) => ({
    url: `${BASE_URL}${service.landing.canonicalPath}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const cityServicePages: MetadataRoute.Sitemap = CITY_SERVICE_PAGES.map((page) => ({
    url: `${BASE_URL}${page.path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...cityPages,
    ...guidePages,
    ...brandLandingPages,
    ...modelLandingPages,
    ...serviceLandingPages,
    ...cityServicePages,
  ];
}
