import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Script from "next/script";
import { config } from "@/lib/config";



const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: config.site.title,
  description: config.site.description,
  keywords: config.seo.keywords,
  authors: [{ name: config.author.name }],
  creator: config.author.name,
  publisher: config.author.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(config.site.url),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: config.images.favicon,
    shortcut: config.images.favicon,
    apple: config.images.favicon,
  },
  openGraph: {
    title: config.site.title,
    description: config.site.description,
    url: config.site.url,
    siteName: config.site.name,
    locale: config.site.locale,
    type: "website",
    images: [
      {
        url: config.images.ogImage,
        width: config.images.ogImageWidth,
        height: config.images.ogImageHeight,
        alt: config.site.title,
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: config.site.title,
    description: config.site.description,
    creator: config.author.twitter,
  },
  robots: config.seo.robots,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={config.site.language}>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${config.analytics.googleAnalytics}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${config.analytics.googleAnalytics}');
          `}
        </Script>
      </head>
      <body className={`${inter.variable} ${caveat.variable} font-sans antialiased`}>
        {children}

        {/* Fixed button/popup for every page */}
        <a
          className="group fixed bottom-0 right-0 z-10 cursor-pointer rounded-tl-xl border-2 border-slate-600/40 
                   bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm 
                   text-sm font-semibold duration-200 hover:from-slate-800/95 hover:to-slate-900/95 
                   shadow-lg shadow-slate-900/20 transform hover:-translate-y-1 hover:shadow-xl 
                   hover:shadow-blue-500/20 hover:border-blue-400/60 hover:ring-1 hover:ring-blue-400/50"
          style={{ padding: '0.5rem 0.75rem 0.75rem 0.75rem' }}
          href={config.author.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <div className="flex flex-row items-center justify-center gap-1.5 text-center">
            <div className="text-slate-200/90">By <span className="text-white font-bold">{config.author.name}</span></div>
            <div className="avatar -mt-1 -mb-1">
              <div className="relative w-7 rounded-full border-2 border-slate-400/40 duration-300 
                           group-hover:rotate-12 group-hover:scale-110 group-hover:border-blue-400/70
                           transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/30
                           hover:ring-1 hover:ring-blue-400/60">
                <Image 
                  alt={config.author.name} 
                  priority
                  width={240}
                  height={240}
                  src={config.author.avatar}
                  className="rounded-full"
                />
              </div>
            </div>
          </div>
        </a>

      </body>
    </html>
  );
}
