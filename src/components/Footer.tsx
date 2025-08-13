import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-spacing bg-[#fffbf5]">
      <div className="container">
        {/* Top Section */}
        <div className="w-full">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center" style={{ gap: '8px' }}>
              <Image
                src="/foto-de-perfil.svg"
                alt="FotoPerfil.eu Logo"
                width={32}
                height={32}
                className="logo-image"
              />
              <span className="text-[#101828] font-semibold text-lg">FotoPerfil.eu</span>
            </div>
            <p className="text-base font-medium text-[#6B7280] sm:text-lg max-w-md">
            Tu foto de perfil perfecta, en segundos y sin costo.
            </p>

            <div className="flex flex-wrap items-center gap-6 mt-2">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <Image src="/media/faces/foto-de-perfil-avatar-hero.webp" alt="Foto de perfil avatar hombre" className="inline-block w-6 h-6 rounded-full ring-2 ring-white" width={24} height={24} />
                  <Image src="/media/faces/foto-de-perfil-avatar-hero0.webp" alt="Foto de perfil avatar mujer" className="inline-block w-6 h-6 rounded-full ring-2 ring-white" width={24} height={24} />
                  <Image src="/media/faces/foto-de-perfil-avatar-hero1.webp" alt="Foto de perfil avatar hombre" className="inline-block w-6 h-6 rounded-full ring-2 ring-white" width={24} height={24} />
                  <Image src="/media/faces/foto-de-perfil-avatar-hero2.webp" alt="Foto de perfil avatar mujer" className="inline-block w-6 h-6 rounded-full ring-2 ring-white" width={24} height={24} />
                </div>
                <p className="text-base font-normal text-[#101828] -mt-0.5">
                  Confía en <span className="font-bold">50,000+</span> usuarios felices
                </p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-[#E5E7EB]" style={{ margin: 'var(--spacing-title) 0' }} />

        {/* Grid Section */}
        <div className="grid grid-cols-1 gap-8 sm:gap-12 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3" style={{ marginTop: 'var(--spacing-title)' }}>
          {/* Features */}
          <div>
            <p className="text-lg font-bold text-[#101828] mb-6">Links</p>
            <ul className="space-y-5 text-base font-normal text-[#6B7280]">
              <li><a href="/upload" className="transition-all duration-150 hover:text-[#7f56d9]">Fotos de Perfil con IA Gratis</a></li>
              <li><a href="/upload" className="transition-all duration-150 hover:text-[#7f56d9]">Fotos de Perfil para Redes Sociales</a></li>
              <li><a href="/fotos-de-perfil-hombre" className="transition-all duration-150 hover:text-[#7f56d9]">Fotos de Perfil para Hombres</a></li>
              <li><a href="/fotos-de-perfil-mujer" className="transition-all duration-150 hover:text-[#7f56d9]">Fotos de Perfil para Mujeres</a></li>
              <li><a href="/fotos-de-perfil-mascota" className="transition-all duration-150 hover:text-[#7f56d9]">Fotos de Perfil para Mascotas</a></li>
              <li><a href="/upload" className="transition-all duration-150 hover:text-[#7f56d9]">PFP Maker</a></li>
            </ul>
          </div>

          {/* More Free Tools */}
          <div>
            <p className="text-lg font-bold text-[#101828] mb-6">Más Herramientas Gratuitas</p>
            <ul className="space-y-5 text-base font-normal text-[#6B7280]">
              <li><a href="https://aiselfi.es/" target="_blank" rel="noopener noreferrer" className="transition-all duration-150 hover:text-[#7f56d9]">Fotos Profesionales con IA</a></li>
  
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-lg font-bold text-[#101828] mb-6">Otros</p>
            <ul className="space-y-5 text-base font-normal text-[#6B7280]">
              <li><a href="#" className="transition-all duration-150 hover:text-[#7f56d9]">Sobre nosotros</a></li>
              <li><Link href="/blog" className="transition-all duration-150 hover:text-[#7f56d9]">Blog</Link></li>
              
            </ul>
          </div>
        </div>

        {/* Add padding between grid section and bottom bar */}
        <div style={{ paddingBottom: 'var(--card-padding)' }} />
        
        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#E5E7EB]">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#6B7280] text-sm">
              © {currentYear} FotoPerfil.eu. Todos los derechos reservados.
            </p>
            <div className="flex" style={{ gap: '2.5rem' }}>
              <Link href="#" className="text-[#6B7280] hover:text-[#7f56d9] text-sm transition-colors duration-200">
                Privacidad
              </Link>
              <Link href="#" className="text-[#6B7280] hover:text-[#7f56d9] text-sm transition-colors duration-200">
                Términos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 