// src/components/PromotionModal.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  avatar: string;
}

interface SaasPromotionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Ame el resultado ! Por fin sonrió de verdad en una foto! 😃🙌",
    avatar: "/avatares/testimonios/paula.webp"
  },
  {
    id: 2,
    quote: "En 15 minutos tenía una sesión de fotos profesionales.",
    avatar: "/avatares/testimonios/raffaele.jpeg"
  },
  {
    id: 3,
    quote: "He actualizado todas mis fotos: LinkedIn, Discord, plataformas de trabajo…",
    avatar: "/avatares/testimonios/alba.png"
  },
  {
    id: 4,
    quote: "“Finalmente logré lo que en más de un año no pude lograr”",
    avatar: "/avatares/testimonios/luis.webp"
  },
  {
    id: 5,
    quote: "“El parecido conmigo misma es literalmente brutal.”",
    avatar: "/avatares/testimonios/lucia.png"
  },
  {
    id: 6,
    quote: "Va brutal, la gracia de esto es que en 3 clics lo tienes y funciona muuuuuy bien.",
    avatar: "/avatares/testimonios/pablo.png"
  },
  {
    id: 7,
    quote: "El realismo que se logra es muy bueno, he intentado hacer imagenes asi usando otras herramientas SIN RESULTADO",
    avatar: "/avatares/testimonios/agustin.webp"
  },
  {
    id: 8,
    quote: "Hice estas fotos con AI basándome en selfies y el resultado fue INCREÍBLE.",
    avatar: "/avatares/testimonios/isabella.png"
  }
];

export default function SaasPromotionModal({ isOpen, onClose }: SaasPromotionModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      // Prevent background scrolling when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setIsVisible(false), 200);
      // Re-enable background scrolling when modal closes
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{ paddingTop: '12rem' }}
    >
      <div className="relative w-full max-w-md mx-4">
        {/* Founder Image and Speech Bubble */}
        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-full" style={{ top: '0.1rem' }}>
          <div className="relative w-40 lg:w-52">
            {/* Speech Bubble */}
            <span className="absolute top-10 right-0 translate-x-[75%] md:leading-tight drop-shadow-sm text-base md:text-xl" style={{ fontFamily: 'var(--font-caveat)' }}>
              <p className="text-white font-bold" style={{ margin: 0 }}>Hola, soy Jon!</p>
              <p className="text-white font-bold" style={{ margin: 0 }}>Soy el maker de FotoPerfil</p>
            </span>
            
            {/* Founder Image */}
            <Image
              src="/soy-kraayenjon1.png"
              alt="Jon Kraayenbrink founder Foto Perfil"
              width={447}
              height={336}
              className="animate-opacity drop-shadow-lg brightness-110 rounded-lg"
              priority
            />
          </div>
        </div>

        {/* Modal Content */}
        <div className="relative bg-white rounded-lg shadow-xl transform transition-all duration-200 scale-100">
          {/* Header Section */}
          <div className="relative z-10 bg-white rounded-t-lg" style={{ padding: 'var(--card-padding)' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--title-spacing)' }}>
              <h2 
                id="modal-title"
                className="font-bold text-lg text-gray-900"
                style={{ margin: 0 }}
              >
                Convierte tus selfies en <span className="relative">
  fotos profesionales
  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='100' height='4' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M0,2 Q25,0 50,2 T100,2' stroke='%23your-accent-color' stroke-width='2' fill='none'/%3e%3c/svg%3e")`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: '20px 4px'
        }}>
  </span>
</span>
              </h2>
              <button 
                onClick={onClose}
                className="btn btn-square btn-ghost btn-sm hover:bg-gray-100"
                aria-label="Close modal"
                style={{ color: 'black', fontWeight: 'bold', marginRight: '-0.5rem', marginTop: '-1.75rem' }}
              >
                <X className="w-5 h-5" style={{ strokeWidth: '3' }} />
              </button>
            </div>

            {/* Content Section */}
            <p className="text-gray-700 text-base" style={{ margin: 0, marginBottom: 'var(--body-spacing)' }}>
              También construí <span className="font-medium text-gray-900">AISelfi.es</span> - El generador de fotos de perfil con IA para convertir tus selfies en fotos de estudio. <span className="font-medium text-gray-900">+63.523 fotos de emprendedores</span> creadas.
            </p>

            {/* CTA Button */}
            <div className="flex justify-center">
              <a 
                href="https://aiselfi.es?ref=fotoperfil"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary group bg-[#ffd00b] hover:bg-[#ffd00b] border-[#ffd00b] hover:border-[#ffd00b] hover:saturate-[1.2] shadow text-black font-medium w-full"
                style={{ padding: '0.75rem 1.5rem' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className="group-hover:scale-110 duration-100" style={{ marginRight: '0.75rem' }}>
                  <path d="M3 10C5.12173 10 7.15656 10.7375 8.65685 12.0503C10.1571 13.363 11 15.1435 11 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M5.23486 2.09283L4.88819 1.15533C4.87166 1.10981 4.84152 1.07049 4.80186 1.0427C4.7622 1.01491 4.71495 1 4.66652 1C4.6181 1 4.57085 1.01491 4.53119 1.0427C4.49153 1.07049 4.46139 1.10981 4.44486 1.15533L4.09819 2.09199C3.95649 2.47543 3.73349 2.82367 3.4445 3.1128C3.15552 3.40193 2.80739 3.6251 2.42402 3.76699L1.48736 4.11283C1.44184 4.12936 1.40252 4.1595 1.37473 4.19916C1.34694 4.23882 1.33203 4.28607 1.33203 4.33449C1.33203 4.38292 1.34694 4.43017 1.37473 4.46983C1.40252 4.50949 1.44184 4.53963 1.48736 4.55616L2.42486 4.90283C2.80799 5.04473 3.1559 5.26782 3.44473 5.5568C3.73356 5.84577 3.95648 6.19379 4.09819 6.57699L4.44486 7.51366C4.52152 7.71949 4.81153 7.71949 4.88819 7.51366L5.23486 6.57616C5.37676 6.19303 5.59986 5.84512 5.88883 5.55629C6.1778 5.26746 6.52582 5.04454 6.90902 4.90283L7.84569 4.55616C7.89121 4.53963 7.93053 4.50949 7.95832 4.46983C7.98611 4.43017 8.00102 4.38292 8.00102 4.33449C8.00102 4.28607 7.98611 4.23882 7.95832 4.19916C7.93053 4.1595 7.89121 4.12936 7.84569 4.11283L6.90819 3.76616C6.52506 3.62425 6.17715 3.40116 5.88832 3.11219C5.59949 2.82322 5.37657 2.47603 5.23486 2.09283Z" fill="currentColor"></path>
                  <path d="M11.0835 9.16663C11.7739 9.16663 12.3335 8.60698 12.3335 7.91663C12.3335 7.22627 11.7739 6.66663 11.0835 6.66663C10.3931 6.66663 9.8335 7.22627 9.8335 7.91663C9.8335 8.60698 10.3931 9.16663 11.0835 9.16663Z" fill="currentColor"></path>
                  <path d="M10 3H14.5C15.8807 3 17 4.11929 17 5.5V14.5C17 15.8807 15.8807 17 14.5 17H5.5C4.11929 17 3 15.8807 3 14.5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                </svg>
                Crear Mis Fotos
              </a>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="h-56 overflow-hidden overflow-y-scroll bg-gray-50 rounded-b-lg">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className={`flex items-center ${
                  index % 2 === 0 ? 'bg-gray-200/50' : 'bg-gray-100/30'
                }`}
                style={{ 
                  padding: '0.75rem var(--card-spacing)',
                  gap: '1rem'
                }}
              >
                <div className="flex-shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={`Testimonial ${testimonial.id}`}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-gray-700 text-sm" style={{ margin: 0 }}>&ldquo;{testimonial.quote}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 