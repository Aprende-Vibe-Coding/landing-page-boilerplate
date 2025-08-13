import Link from 'next/link';
import Image from 'next/image';

interface AICodingHeroProps {
  title: string;
  subtitle?: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  featureText: string;
  featureHighlight: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function AICodingHero({
  title,
  subtitle,
  description,
  ctaText,
  ctaLink,
  featureText,
  featureHighlight,
  imageSrc,
  imageAlt,
}: AICodingHeroProps) {
  const hasImage = imageSrc && imageAlt;

  return (
    <header className="hero-section">
      <div className="hero-container">
        <div className={hasImage ? "hero-grid" : "hero-grid-no-image"}>
          {/* Left content */}
          <div className="hero-content">
            <div className="spacing-section">
              <div className="spacing-title">
                <h1 className="h1-heading">
                  {title.split('\n').map((line, index) => (
                    <span key={index}>
                      {line}
                      {index < title.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </h1>
                {subtitle && (
                  <p className="body-large" style={{ marginTop: 'var(--title-spacing)' }}>
                    {subtitle}
                  </p>
                )}
              </div>
              <div className="spacing-body">
                <p className="body-large">
                  {description.split('\n').map((line, index) => (
                    <span key={index}>
                      {line}
                      {index < description.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
              <div className="cta-wrapper">
                <Link href={ctaLink} className="btn-hero">
                  {ctaText}
                </Link>
                <div className="feature-note">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    aria-hidden="true" 
                    role="img" 
                    className="feature-note-icon"
                    preserveAspectRatio="xMidYMid meet" 
                    viewBox="0 0 256 256"
                  >
                    <g fill="currentColor">
                      <path d="M152 80H56l48-48Z" opacity=".2"></path>
                      <path d="M200 216a88.1 88.1 0 0 1-88-88V88h40a8 8 0 0 0 5.66-13.66l-48-48a8 8 0 0 0-11.32 0l-48 48A8 8 0 0 0 56 88h40v40a104.11 104.11 0 0 0 104 104a8 8 0 0 0 0-16ZM104 43.31L132.69 72H75.31Z"></path>
                    </g>
                  </svg>
                  <span className="small-text">
                    <span className="bold-text">{featureHighlight}</span> {featureText}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right image - only render if image props are provided */}
          {hasImage && (
            <div className="hero-image">
              <div className="hero-image-wrapper">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  width={1200}
                  height={1200}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="w-full h-auto"
                  priority
                  quality={90}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
