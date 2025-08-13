#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setupBoilerplate() {
  console.log('🚀 Setting up your boilerplate...\n');

  const siteName = await question('Site name: ');
  const siteTitle = await question('Site title: ');
  const siteDescription = await question('Site description: ');
  const siteUrl = await question('Site URL (e.g., https://yoursite.com): ');
  const language = await question('Language (e.g., en, es): ');
  const locale = await question('Locale (e.g., en_US, es_ES): ');
  const authorName = await question('Author name: ');
  const twitter = await question('Twitter handle (e.g., @username): ');
  const linkedin = await question('LinkedIn URL: ');
  const avatar = await question('Avatar image path (e.g., /avatar.png): ');
  const keywords = await question('Keywords (comma-separated): ');
  const googleAnalytics = await question('Google Analytics ID (e.g., G-XXXXXXXXXX): ');

  const config = {
    site: {
      name: siteName,
      title: siteTitle,
      description: siteDescription,
      url: siteUrl,
      language,
      locale
    },
    author: {
      name: authorName,
      twitter,
      linkedin,
      avatar
    },
    seo: {
      keywords: keywords.split(',').map(k => k.trim()),
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1
        }
      }
    },
    images: {
      favicon: "/favicon.ico",
      ogImage: "/og-image.png",
      ogImageWidth: 1200,
      ogImageHeight: 630
    },
    analytics: {
      googleAnalytics
    },
    sitemap: {
      changefreq: "weekly",
      priority: 1,
      sitemapSize: 5000,
      exclude: [
        "/api",
        "/api/*",
        "/api/server-sitemap",
        "/admin",
        "/admin/*"
      ],
      disallow: [
        "/api",
        "/api/*",
        "/*?*",
        "/admin",
        "/admin/*"
      ]
    }
  };

  // Write the configuration file
  fs.writeFileSync(
    path.join(process.cwd(), 'site-config.json'),
    JSON.stringify(config, null, 2)
  );

  console.log('\n✅ Configuration created successfully!');
  console.log('📝 Edit site-config.json to customize further');
  console.log('🚀 Run "npm run dev" to start development');

  rl.close();
}

setupBoilerplate().catch(console.error);
