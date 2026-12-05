import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/siteConfig';

/**
 * Gera o arquivo `robots.txt` dinâmico do Next.js.
 * Libera indexação pública e bloqueia rotas internas (`/api/` e `/design-system`).
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/design-system'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
