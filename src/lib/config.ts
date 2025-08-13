import siteConfig from '../../site-config.json';

export interface SiteConfig {
  site: {
    name: string;
    title: string;
    description: string;
    url: string;
    language: string;
    locale: string;
  };
  author: {
    name: string;
    twitter: string;
    linkedin: string;
    avatar: string;
  };
  seo: {
    keywords: string[];
    robots: {
      index: boolean;
      follow: boolean;
      googleBot: {
        index: boolean;
        follow: boolean;
        "max-video-preview": number;
        "max-image-preview": string;
        "max-snippet": number;
      };
    };
  };
  images: {
    favicon: string;
    ogImage: string;
    ogImageWidth: number;
    ogImageHeight: number;
  };
  analytics: {
    googleAnalytics: string;
  };
  sitemap: {
    changefreq: string;
    priority: number;
    sitemapSize: number;
    exclude: string[];
    disallow: string[];
  };
}

export const config: SiteConfig = siteConfig;

// Helper functions
export const getSiteUrl = (path: string = '') => `${config.site.url}${path}`;
export const getOgImageUrl = () => getSiteUrl(config.images.ogImage);
export const getFaviconUrl = () => getSiteUrl(config.images.favicon);
