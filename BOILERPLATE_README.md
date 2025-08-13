# Next.js Boilerplate with Configuration System

This is a reusable Next.js boilerplate with a centralized configuration system that makes it easy to customize for different projects.

## ✨ Features

- **Centralized Configuration**: All site-specific data in one JSON file
- **TypeScript Support**: Full type safety for configuration
- **SEO Optimized**: Metadata, Open Graph, Twitter Cards
- **Sitemap Generation**: Automatic sitemap with customizable rules
- **Analytics Ready**: Google Analytics integration
- **Responsive Design**: Mobile-first approach
- **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd boilerplate-simple
npm install
```

### 2. Setup Configuration
```bash
npm run setup
```
This will guide you through setting up your site configuration.

### 3. Start Development
```bash
npm run dev
```

## 📁 Configuration System

The entire site configuration is managed through a single `site-config.json` file:

### Configuration Structure

```json
{
  "site": {
    "name": "Your Site Name",
    "title": "Your Site Title",
    "description": "Your site description",
    "url": "https://yoursite.com",
    "language": "en",
    "locale": "en_US"
  },
  "author": {
    "name": "Your Name",
    "twitter": "@yourhandle",
    "linkedin": "https://linkedin.com/in/yourprofile",
    "avatar": "/your-avatar.png"
  },
  "seo": {
    "keywords": ["keyword1", "keyword2"],
    "robots": { /* SEO settings */ }
  },
  "images": {
    "favicon": "/favicon.ico",
    "ogImage": "/og-image.png",
    "ogImageWidth": 1200,
    "ogImageHeight": 630
  },
  "analytics": {
    "googleAnalytics": "G-XXXXXXXXXX"
  },
  "sitemap": {
    "exclude": ["/admin", "/api/*"],
    "disallow": ["/admin", "/api/*"]
  }
}
```

## 🔧 Files Automatically Updated

When you modify `site-config.json`, these files automatically use the new values:

- `src/app/layout.tsx` - Page metadata, analytics, author info
- `next-sitemap.config.js` - Sitemap generation settings
- `src/app/robots.ts` - Dynamic robots.txt generation
- Any components using the config utility

### ⚠️ Font Configuration

**Note**: Font configurations (Inter, Caveat) are hardcoded in `src/app/layout.tsx` due to Next.js limitations. Font loader values must be literal strings and cannot be dynamic. To change fonts:

1. Update the font imports in `src/app/layout.tsx`
2. Modify the CSS variables (`--font-inter`, `--font-caveat`) if needed
3. Update your Tailwind config if using custom font families

## 📝 Manual Customization

### 1. Direct Configuration Edit
Edit `site-config.json` directly for quick changes:

```bash
# Open configuration file
code site-config.json
```

### 2. Using the Template
Copy from the template for new projects:

```bash
cp site-config.template.json site-config.json
# Edit the new file with your values
```

### 3. Replace Assets
Update your visual assets:

```bash
# Replace with your images
public/
  ├── favicon.ico        # Your favicon
  ├── og-image.png       # Open Graph image (1200x630)
  └── your-avatar.png    # Author avatar
```

## 🛠 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run setup        # Interactive configuration setup
npm run lint         # Run ESLint
```

## 📦 Adding New Configuration Options

1. **Update the interface** in `src/lib/config.ts`:
```typescript
export interface SiteConfig {
  // ... existing properties
  newSection: {
    newProperty: string;
  };
}
```

2. **Add to configuration files**:
```json
// site-config.json & site-config.template.json
{
  "newSection": {
    "newProperty": "default value"
  }
}
```

3. **Use in components**:
```typescript
import { config } from '@/lib/config';

// Access your new configuration
const value = config.newSection.newProperty;
```

## 🎨 Customizing Components

The boilerplate includes several customizable components:

- **Navigation**: Update in `src/components/Navigation.tsx`
- **Hero Section**: Modify `src/components/Hero.tsx`
- **Footer**: Edit `src/components/Footer.tsx`
- **Author Badge**: Configured via `site-config.json`

## 🔍 SEO Configuration

The boilerplate automatically generates:

- **Meta tags** from site configuration
- **Open Graph** tags for social sharing
- **Twitter Cards** for Twitter sharing
- **Structured data** for search engines
- **Sitemap** with customizable exclusions
- **Robots.txt** with configurable rules

## 📱 Responsive Design

Built mobile-first with Tailwind CSS:

- Responsive navigation
- Optimized images with Next.js Image
- Touch-friendly interactions
- Modern CSS Grid and Flexbox layouts

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with different configurations
5. Submit a pull request

## 📄 License

MIT License - feel free to use this boilerplate for any project!

---

## 🆘 Support

If you encounter issues:

1. Check the configuration syntax in `site-config.json`
2. Ensure all required fields are filled
3. Verify image paths exist in the `public` folder
4. Run `npm run lint` to check for code issues

For more help, please open an issue in the repository.
