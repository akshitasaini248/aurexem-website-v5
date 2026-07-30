import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
const base = 'https://aurexem-website-v5-4iyi.vercel.app';
  const routes = ['', '/services', '/contact', '/privacy', '/terms'];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));
}
