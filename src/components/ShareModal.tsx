'use client';

import { useState } from 'react';
import { X, Mail, Copy, Check } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareUrl?: string;
}

export default function ShareModal({ isOpen, onClose, shareUrl = '' }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleSocialShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const text = encodeURIComponent('Check out this awesome profile picture template!');
    
    let shareLink = '';
    
    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${text}`;
        break;
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case 'email':
        shareLink = `mailto:?subject=${text}&body=${encodedUrl}`;
        break;
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank', 'width=600,height=400');
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative bg-[#2a2a2a] rounded-2xl border border-[#374151] w-full max-w-md mx-4 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute z-10 w-8 h-8 flex items-center justify-center text-[#a1a1aa] hover:text-white transition-colors"
          style={{ 
            top: 'var(--card-spacing)', 
            right: 'var(--card-spacing)' 
          }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div style={{ 
          padding: 'var(--card-padding)',
          paddingTop: 'calc(var(--card-padding) + var(--card-spacing))'
        }}>
          <h2 
            className="text-xl font-semibold text-white text-center"
            style={{ 
              margin: 0,
              marginBottom: 'var(--title-spacing)'
            }}
          >
            Share this profile picture template
          </h2>

          {/* Social Share Buttons */}
          <div 
            className="flex justify-center"
            style={{ 
              gap: 'var(--card-spacing)',
              marginBottom: 'var(--title-spacing)'
            }}
          >
            {/* Facebook */}
            <button
              onClick={() => handleSocialShare('facebook')}
              className="flex flex-col items-center bg-[#1a1a1a] hover:bg-[#374151] rounded-lg border border-[#374151] hover:border-[#8B5CF6] transition-all duration-200 group"
              style={{ 
                padding: 'var(--card-spacing)',
                minWidth: '80px'
              }}
            >
              <div className="w-9 h-9 flex items-center justify-center" style={{ marginBottom: '0.5rem' }}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
                  <path 
                    fillRule="evenodd" 
                    clipRule="evenodd" 
                    d="M 24 12.069 C 24 5.409 18.632 0 12 0 S 0 5.41 0 12.069 C 0 18.099 4.389 23.095 10.129 24 v -8.44 H 7.082 V 12.07 h 3.047 V 9.413 c 0 -3.03 1.793 -4.702 4.536 -4.702 c 1.312 0 2.684 0.237 2.684 0.237 v 2.97 H 15.84 c -1.489 0 -1.96 0.934 -1.96 1.889 v 2.262 h 3.331 l -0.529 3.492 h -2.791 V 24 C 19.61 23.095 24 18.098 24 12.069 Z" 
                    fill="rgb(24, 121, 242)"
                  />
                </svg>
              </div>
              <span className="text-white font-medium text-sm" style={{ margin: 0 }}>Facebook</span>
            </button>

            {/* X (Twitter) */}
            <button
              onClick={() => handleSocialShare('twitter')}
              className="flex flex-col items-center bg-[#1a1a1a] hover:bg-[#374151] rounded-lg border border-[#374151] hover:border-[#8B5CF6] transition-all duration-200 group"
              style={{ 
                padding: 'var(--card-spacing)',
                minWidth: '80px'
              }}
            >
              <div className="w-9 h-9 flex items-center justify-center" style={{ marginBottom: '0.5rem' }}>
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#clip0_475_1283)">
                    <path d="M9.66134 0H0.103482L11.2088 16.3794L0 30H3.01034L12.5682 18.3838L20.4445 30H30L17.8082 12.0166L27.6952 0H24.6848L16.4487 10.0122L9.66134 0ZM21.7004 27.5L4.71308 2.5H8.40311L25.3904 27.5H21.7004Z" fill="white"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_475_1283">
                      <rect width="30" height="30" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <span className="text-white font-medium text-sm" style={{ margin: 0 }}>X</span>
            </button>

            {/* LinkedIn */}
            <button
              onClick={() => handleSocialShare('linkedin')}
              className="flex flex-col items-center bg-[#1a1a1a] hover:bg-[#374151] rounded-lg border border-[#374151] hover:border-[#8B5CF6] transition-all duration-200 group"
              style={{ 
                padding: 'var(--card-spacing)',
                minWidth: '80px'
              }}
            >
              <div className="w-9 h-9 flex items-center justify-center" style={{ marginBottom: '0.5rem' }}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
                  <path 
                    fillRule="evenodd" 
                    clipRule="evenodd" 
                    d="M 19 0 H 5 a 5 5 0 0 0 -5 5 v 14 a 5 5 0 0 0 5 5 h 14 a 5 5 0 0 0 5 -5 V 5 a 5 5 0 0 0 -5 -5 Z M 8 19 H 5 V 8 h 3 v 11 Z M 6.5 6.732 c -0.966 0 -1.75 -0.79 -1.75 -1.764 s 0.784 -1.764 1.75 -1.764 s 1.75 0.79 1.75 1.764 s -0.783 1.764 -1.75 1.764 Z M 20 19 h -3 v -5.604 c 0 -3.368 -4 -3.113 -4 0 V 19 h -3 V 8 h 3 v 1.765 c 1.396 -2.586 7 -2.777 7 2.476 V 19 Z" 
                    fill="rgb(24, 121, 242)"
                  />
                </svg>
              </div>
              <span className="text-white font-medium text-sm" style={{ margin: 0 }}>LinkedIn</span>
            </button>

            {/* Email */}
            <button
              onClick={() => handleSocialShare('email')}
              className="flex flex-col items-center bg-[#1a1a1a] hover:bg-[#374151] rounded-lg border border-[#374151] hover:border-[#8B5CF6] transition-all duration-200 group"
              style={{ 
                padding: 'var(--card-spacing)',
                minWidth: '80px'
              }}
            >
              <div className="w-9 h-9 flex items-center justify-center" style={{ marginBottom: '0.5rem' }}>
                <Mail className="w-8 h-8 text-[#6b7280]" />
              </div>
              <span className="text-white font-medium text-sm" style={{ margin: 0 }}>Email</span>
            </button>
          </div>

          {/* URL Copy Section */}
          <div 
            className="relative" 
            style={{ paddingBottom: 'var(--card-spacing)' }}
          >
            <div className="relative flex items-center bg-[#1a1a1a] border border-[#374151] rounded-lg overflow-hidden">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 bg-transparent text-white text-sm outline-none"
                style={{ 
                  fontSize: '14px',
                  padding: '0.75rem var(--card-spacing)'
                }}
              />
              <button
                onClick={handleCopy}
                className={`absolute rounded-md transition-all duration-200 flex items-center justify-center ${
                  copied 
                    ? 'bg-green-600 text-white' 
                    : 'bg-[#374151] text-white hover:bg-[#8B5CF6]'
                }`}
                style={{ 
                  right: '0.25rem',
                  top: '0.25rem',
                  bottom: '0.25rem',
                  padding: '0.5rem 0.75rem',
                  gap: '0.5rem',
                  minWidth: '70px'
                }}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span className="text-xs font-medium" style={{ margin: 0 }}>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="text-xs font-medium" style={{ margin: 0 }}>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 