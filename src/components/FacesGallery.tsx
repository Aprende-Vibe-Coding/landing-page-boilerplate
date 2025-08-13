import Image from 'next/image';

const FacesGallery = () => {
  // Available face images - repeat them to get 12 total
  const faceImages = [
    '/media/faces/example-face0.webp',
    '/media/faces/example-face1.webp', 
    '/media/faces/example-face2.webp',
    '/media/faces/example-face3.webp',
    '/media/faces/example-face4.webp',
    '/media/faces/example-face5.webp',
    '/media/faces/example-face6.webp',
    '/media/faces/example-face7.webp',
   '/media/faces/foto-perfil-mascota-ejemplo-0.webp',
   '/media/faces/foto-perfil-mascota-ejemplo-1.webp',
   '/media/faces/foto-perfil-mascota-ejemplo-2.webp',
   '/media/faces/foto-perfil-mascota-ejemplo-3.webp',

  ];

  // Create array of 12 images by repeating the 4 available ones
  const displayImages = Array.from({ length: 12 }, (_, i) => 
    faceImages[i % faceImages.length]
  );

  return (
    <section id="faces" className="section-spacing">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-h2 text-[#1F2937] mb-6">
          Ejemplos de fotos de perfil que puedes crear
          </h2>
          <p className="text-body text-[#6B7280] max-w-2xl mb-12" style={{ margin: 0 }}>
          Elegí entre docenas de estilos para destacar en redes, CVs o presentaciones. Desde fondos minimalistas hasta colores creativos. Elige la foto de perfil que mejor se adapte a tu estilo.
          </p>
          
          <div className="grid grid-cols-4 gap-4 mx-8">
            {displayImages.map((imageSrc, index) => (
              <div 
                key={index} 
                className="aspect-square bg-white rounded-full border border-[#E5E7EB] hover:border-[#6B46C1] transition-all duration-200 overflow-hidden p-2 shadow-sm"
              >
                <Image
                  src={imageSrc}
                  alt={`Ejemplo de foto de perfil ${index + 1}`}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacesGallery; 