import { getServerSideSitemap } from 'next-sitemap';
import { ISitemapField } from 'next-sitemap';

// Define allowed changefreq values
type Changefreq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

export async function GET() {
  // List of static URLs for fotoperfil.eu
  const staticPages = [
    'https://aprendevibecoding.com',
    
  ];

  // Filter out any URLs with query parameters
  const filteredPages = staticPages.filter(url => !url.includes('?'));

  // Map static pages to the format needed for the sitemap
  const staticFields: ISitemapField[] = filteredPages.map((url) => ({
    loc: url,
    lastmod: new Date().toISOString(),
    changefreq: 'weekly' as Changefreq,
    priority: 1,
  }));

  try {
    // Only static fields for fotoperfil.eu
    return getServerSideSitemap(staticFields);
  } catch (error) {
    console.error('Error generating dynamic sitemap:', error);
    // Fallback to static pages
    return getServerSideSitemap(staticFields);
  }
} 