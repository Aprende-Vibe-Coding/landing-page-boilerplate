import Image from 'next/image';

interface SponsoredBannerProps {
  title: string;
  text: string;
  buttonText: string;
  buttonHref?: string;
  imageSrc: string;
  imageAlt: string;
  onButtonClick?: () => void;
}

export default function SponsoredBanner({ 
  title, 
  text, 
  buttonText, 
  buttonHref,
  imageSrc, 
  imageAlt,
  onButtonClick 
}: SponsoredBannerProps) {
  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else if (buttonHref) {
      window.open(buttonHref, '_blank');
    }
  };

  return (
    <div className="bg-[#252525] rounded-xl" style={{ padding: 'calc(var(--card-padding) * 0.75)' }}>
      <div className="flex flex-col md:flex-row items-center" style={{ gap: 'var(--card-spacing)' }}>
        {/* Left - Content */}
        <div className="w-full md:flex-[1] text-center md:text-left">
          <h3 className="text-h3 text-white" style={{ marginBottom: 'calc(var(--title-spacing) * 0.5)' }}>
            {title}
          </h3>
          <p className="text-body text-[#a1a1aa]" style={{ marginBottom: 'var(--card-spacing)' }}>
            {text}
          </p>
          <button
            onClick={handleButtonClick}
            className="btn-primary"
            style={{ padding: '0.625rem 1.5rem' }}
          >
            {buttonText}
          </button>
        </div>

        {/* Right - Image */}
        <div className="w-full md:flex-[2]">
          <div className="relative w-full h-44 md:h-56">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
} 