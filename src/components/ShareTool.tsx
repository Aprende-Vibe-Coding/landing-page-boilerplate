"use client";

import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLinkedin, 
  faTwitter, 
  faFacebook, 
  faReddit, 
  faPinterest, 
  faWhatsapp, 
  faTelegram 
} from '@fortawesome/free-brands-svg-icons';

const ShareSection: React.FC = () => {
  const [shareUrl, setShareUrl] = useState('');

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  return (
    <div style={{ textAlign: 'center', margin: '20px 0' }}>
      <div style={{ fontSize: '14px', fontWeight: '500' }}>
        <div>Comparte este artículo en:</div>
      </div>
      <div style={{ display: 'inline-flex', gap: '10px' }}>
        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', transition: 'transform 0.2s' }} 
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')} 
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onClick={() => window.open('https://www.linkedin.com/shareArticle?url=' + shareUrl, '_blank')}>
          <FontAwesomeIcon icon={faLinkedin} size="2x" style={{ color: 'lightgrey' }} />
        </button>
        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', transition: 'transform 0.2s' }} 
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')} 
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onClick={() => window.open('https://twitter.com/intent/tweet?url=' + shareUrl, '_blank')}>
          <FontAwesomeIcon icon={faTwitter} size="2x" style={{ color: 'lightgrey' }} />
        </button>
        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', transition: 'transform 0.2s' }} 
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')} 
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onClick={() => window.open('https://www.facebook.com/sharer/sharer.php?u=' + shareUrl, '_blank')}>
          <FontAwesomeIcon icon={faFacebook} size="2x" style={{ color: 'lightgrey' }} />
        </button>
        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', transition: 'transform 0.2s' }} 
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')} 
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onClick={() => window.open('https://www.reddit.com/submit?url=' + shareUrl, '_blank')}>
          <FontAwesomeIcon icon={faReddit} size="2x" style={{ color: 'lightgrey' }} />
        </button>
        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', transition: 'transform 0.2s' }} 
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')} 
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onClick={() => window.open('https://pinterest.com/pin/create/button/?url=' + shareUrl, '_blank')}>
          <FontAwesomeIcon icon={faPinterest} size="2x" style={{ color: 'lightgrey' }} />
        </button>
        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', transition: 'transform 0.2s' }} 
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')} 
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onClick={() => window.open('https://api.whatsapp.com/send?text=' + shareUrl, '_blank')}>
          <FontAwesomeIcon icon={faWhatsapp} size="2x" style={{ color: 'lightgrey' }} />
        </button>
        <button style={{ border: 'none', background: 'transparent', cursor: 'pointer', transition: 'transform 0.2s' }} 
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')} 
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onClick={() => window.open('https://t.me/share/url?url=' + shareUrl, '_blank')}>
          <FontAwesomeIcon icon={faTelegram} size="2x" style={{ color: 'lightgrey' }} />
        </button>
      </div>
    </div>
  );
};

export default ShareSection;