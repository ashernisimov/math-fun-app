import { MetadataRoute } from 'next';
import { getAllTools } from '@/lib/data-loader';

const BASE_URL = 'https://www.example.com'; // Replace with actual domain

export default function sitemap(): MetadataRoute.Sitemap {
  const tools = getAllTools();

  const toolPages = tools.map(tool => ({
    url: `${BASE_URL}/tool/${tool.slug}`,
    lastModified: new Date(tool.verified_at),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const staticPages = [
    '/',
    '/categories',
    '/deals',
    '/free-tools',
    '/submit-tool',
    '/about',
    '/contact',
  ].map(route => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '/' ? 1.0 : 0.7,
  }));

  return [
    ...staticPages,
    ...toolPages,
  ];
}
