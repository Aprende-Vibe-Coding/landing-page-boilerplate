import Image from 'next/image';
import Link from 'next/link';

const exampleFaces = [
  {
    id: 1,
    src: '/avatares/foto-de-perfil-mujer.webp',
    alt: 'Foto de perfil de mujer ejemplo',
    href: '/fotos-de-perfil-mujer'
  },
  {
    id: 2,
    src: '/avatares/foto-de-perfil-hombre.webp',
    alt: 'Foto de perfil de hombre ejemplo',
    href: '/fotos-de-perfil-hombre'
  },
  {
    id: 3,
    src: '/avatares/foto-de-perfil-perro.webp',
    alt: 'Foto de perfil de mascota ejemplo',
    href: '/fotos-de-perfil-mascota'
  }
];

export default function CTA2() {
  return (
    <section className="section-spacing">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          {/* Updated background color for light theme */}
          <div className="bg-[#E0E7FF] rounded-xl" style={{ padding: 'var(--card-padding)' }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Headline */}
              <div className="text-center lg:text-left">
                <h2 className="text-h2 text-[#101828] leading-tight">
                  Crea una foto de perfil única
                </h2>
              </div>

              {/* Right Column - CTA and Examples */}
              <div className="flex flex-col items-center lg:items-end text-center lg:text-right">
                {/* CTA Section - Button and Examples in one row */}
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Upload Button */}
                  <Link 
                    href="/upload"
                    className="btn-primary whitespace-nowrap"
                    style={{ paddingTop: '1rem', paddingBottom: '1rem' }}
                  >
                    Crear mi foto de perfil
                  </Link>

                  {/* Or Try This Section - Inline */}
                  <div className="flex items-center gap-3">
                    <span className="text-small text-[#6B7280] whitespace-nowrap" style={{ margin: 0 }}>
                      o prueba
                    </span>
                    
                    {/* Example Faces */}
                    <div className="flex space-x-3">
                      {exampleFaces.map((face) => (
                        <Link
                          key={face.id}
                          href={face.href}
                          className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-transparent hover:border-[#7f56d9] transition-all duration-300 hover:scale-110 cursor-pointer"
                        >
                          <Image
                            src={face.src}
                            alt={face.alt}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 