import Link from 'next/link';
import Image from 'next/image';
// import { AnimatedTooltip } from '@/components/ui/animated-tooltip';
import { Typewriter } from '@/components/ui/typewriter';

// Note: testimonialUsers array has been commented out as it's not currently used
// const testimonialUsers = [...];

export default function Hero() {
  const synonyms = [
    'aburrida',
    'básica',
    'típica',
    'ordinaria'
  ];

  return (
    <section id="hero" className="section-spacing bg-[#fffbf5]">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16">
            {/* Left content */}
            <div className="flex-1 lg:max-w-2xl">
              <h1 className="text-h1 text-[#101828]">
                Tu foto de perfil<br />
                no tiene que ser<br />
                <Typewriter 
                  text={synonyms}
                  speed={100}
                  waitTime={2000}
                  deleteSpeed={50}
                  className="text-[#7f56d9]"
                  showCursor={true}
                  cursorChar="..."
                  cursorClassName="text-[#7f56d9]"
                />
              </h1>
              <p className="text-body text-[#6B7280] max-w-3xl" style={{ margin: 0, marginBottom: '2rem' }}>
              Sube una foto, descarga una foto de perfil única. Gratis. Sin marcas de agua. Ideal para LinkedIn, Instagram, WhatsApp y más.
              </p>
               
              <div className="flex gap-4 mb-8">
                <Link href="/upload" className="btn-primary">
                Crear foto de perfil
                </Link>
                <Link href="#faces" className="btn-secondary">
                  Ver ejemplos
                </Link>
              </div>

              {/* Testimonial users */}
              <div className="flex flex-col items-start gap-3">
                <p className="text-small text-[#6B7280]" style={{ margin: 0 }}>100% Gratis. Sin registro.</p>
                <div className="flex flex-wrap items-center gap-6 mt-2">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <Image src="/media/faces/foto-de-perfil-avatar-hero.webp" alt="Foto de perfil avatar hombre" className="inline-block w-8 h-8 rounded-full ring-2 ring-white" width={24} height={24} />
                  <Image src="/media/faces/foto-de-perfil-avatar-hero0.webp" alt="Foto de perfil avatar mujer" className="inline-block w-8 h-8 rounded-full ring-2 ring-white" width={24} height={24} />
                  <Image src="/media/faces/foto-de-perfil-avatar-hero1.webp" alt="Foto de perfil avatar hombre" className="inline-block w-8 h-8 rounded-full ring-2 ring-white" width={24} height={24} />
                  <Image src="/media/faces/foto-de-perfil-avatar-hero2.webp" alt="Foto de perfil avatar mujer" className="inline-block w-8 h-8 rounded-full ring-2 ring-white" width={24} height={24} />

                </div>
                <p className="text-base font-normal text-[#101828] -mt-0.5" style={{ margin: 0 }}>
                  <span className="font-bold">50,000+</span> fotos mejoradas
                </p>
                </div>
                </div>
              </div>
            </div>

            {/* Right image */}
            <div className="flex-[1.5] w-full">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/foto-perfil-hero.webp"
                  alt="Foto de Perfil"
                  fill
                  className="object-contain rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 