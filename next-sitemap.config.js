const siteConfig = require('./site-config.json');

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: siteConfig.site.url,
  generateRobotsTxt: false,
  changefreq: siteConfig.sitemap.changefreq,
  priority: siteConfig.sitemap.priority,
  sitemapSize: siteConfig.sitemap.sitemapSize,
  
  // Exclude API routes and server-side sitemap from the automatic generation
  exclude: siteConfig.sitemap.exclude,
  
  // Simplified transform function for single language (Spanish)
  transform: async (config, path) => {
    // Skip URLs with query parameters
    if (path.includes('?')) {
      return null;
    }
    // Return default data for all valid URLs
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: [],
    };
  },
  
  // Set up robots.txt options
  robotsTxtOptions: {
    // Include both the automatic sitemap and the server-side database-driven sitemap
    additionalSitemaps: [
      `${siteConfig.site.url}/api/server-sitemap`
    ],
    
    // Set up policies to control crawler access
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: siteConfig.sitemap.disallow
      }
    ]
  },
} 