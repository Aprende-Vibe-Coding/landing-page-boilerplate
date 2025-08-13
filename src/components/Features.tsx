import Image from 'next/image';
import { Wand2 } from 'lucide-react';

export default function Features() {
  return (
    <section className="section-spacing">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-h2 text-[#101828] max-w-4xl">
          Todo lo que necesitás para crear una gran foto de perfil
          </h2>
          <p className="text-body text-[#6B7280] max-w-3xl" style={{ margin: 0, marginBottom: '3rem' }}>
         Crea fotos de perfil profesionales y creativas en minutos, con herramientas que antes solo tenían los diseñadores.
          </p>
          
          <div className="grid-features">
            <div className="card">
              <div className="feature-wrap">
                <div className="w-12 h-12 bg-[#7f56d9] rounded-lg flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-h3 text-[#101828]">
                Eliminación de fondo automática
                </h3>
                <p className="text-body">
                La IA elimina el fondo de tu foto al instante, sin importar qué tan complejo sea. Olvídate de recortar manualmente: nuestra tecnología hace el trabajo por ti con precisión profesional.                </p>
              </div>
              <Image 
                src="/foto-de-perfil-quitar-fondo.webp" 
                alt="Elimina el fondo de tu foto de perfil" 
                className="w-full mt-auto"
                width={400}
                height={300}
              />
            </div>

            <div className="card">
              <div className="feature-wrap">
                <div className="w-12 h-12 bg-[#7f56d9] rounded-lg flex items-center justify-center mb-6">
                  <Wand2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-h3 text-[#101828]">
                Mejora con inteligencia artificial
                </h3>
                <p className="text-body">
                Nuestros algoritmos optimizan automáticamente la iluminación, el contraste y la nitidez de tu imagen. Obtén resultados de calidad de estudio sin ser un experto en edición.
                </p>
              </div>
              <Image 
                src="/foto-de-perfil-plantillas.webp" 
                alt="Elige entre cientos de fondos, colores, marcos y efectos para tu foto de perfil" 
                className="w-full mt-auto"
                width={400}
                height={300}
              />
            </div>

            <div className="card">
              <div className="feature-wrap">
                <div className="w-12 h-12 bg-[#7f56d9] rounded-lg flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-h3 text-[#101828]">
                Personalización completa
                </h3>
                <p className="text-body">
                Elige entre cientos de fondos, colores, marcos y efectos. Crea una foto de perfil única que refleje tu personalidad y se adapte perfectamente a cualquier plataforma.
                </p>
              </div>
              <Image 
                src="/foto-de-perfil-editor.webp" 
                alt="Edita tu foto de perfil" 
                className="w-full mt-auto"
                width={400}
                height={300}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 