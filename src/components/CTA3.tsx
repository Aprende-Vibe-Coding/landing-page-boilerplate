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

export default function CTA3() {
  return (
    <section style={{ padding: 'calc(var(--section-spacing) * 0.6) 0' }}>
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#E0E7FF] rounded-xl" style={{ padding: 'calc(var(--card-padding) * 0.75)' }}>
            <div className="flex flex-col md:flex-row items-center justify-between" style={{ gap: 'var(--card-spacing)' }}>
              {/* Left - Compact Headline */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-h3 text-[#101828]" style={{ marginBottom: 'calc(var(--title-spacing) * 0.5)' }}>
                ¿Listo para crear tu foto de perfil?
                </h3>
                <p className="text-body text-[#6B7280]" style={{ margin: 0 }}>
                  Transforma tu foto en segundos
                </p>
              </div>

              {/* Right - Compact CTA */}
              <div className="flex flex-col sm:flex-row items-center" style={{ gap: 'var(--title-spacing)' }}>
                {/* Upload Button - Smaller */}
                <Link href="/upload" className="btn-primary" style={{ padding: '0.625rem 1.5rem' }}>
                  Crear mi foto de perfil
                </Link>

                {/* Example Faces - Smaller and Inline */}
                <div className="flex items-center" style={{ gap: 'calc(var(--card-spacing) * 0.5)' }}>
                  <span className="text-small text-[#6B7280] whitespace-nowrap" style={{ margin: 0 }}>
                    o prueba
                  </span>
                  <div className="flex" style={{ gap: 'calc(var(--card-spacing) * 0.33)' }}>
                    {exampleFaces.map((face) => (
                      <Link
                        key={face.id}
                        href={face.href}
                        className="relative w-8 h-8 rounded-full overflow-hidden border border-[#E5E7EB] hover:border-[#7f56d9] transition-all duration-300 hover:scale-110 cursor-pointer"
                      >
                        <Image
                          src={face.src}
                          alt={face.alt}
                          fill
                          className="object-cover"
                          sizes="32px"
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
    </section>
  );
} 