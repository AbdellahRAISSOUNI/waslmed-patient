import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/dashboard', '/uploads/', '/test-conversation', '/test-gemini'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
