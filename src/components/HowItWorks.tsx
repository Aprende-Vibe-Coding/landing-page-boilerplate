import Image from 'next/image';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Sube tu foto",
      description: "Arrastra tu selfie o foto favorita a nuestra plataforma. Aceptamos JPG, PNG y otros formatos populares.",
      textLeft: true,
      image: "/pasos/foto-de-perfil-paso-1.png"
    },
    {
      number: "02", 
      title: "La IA elimina el fondo",
      description: "Nuestra inteligencia artificial reconoce automáticamente tu figura y elimina el fondo con precisión profesional. Este proceso toma solo unos segundos.",
      textLeft: false,
      image: "/pasos/foto-de-perfil-paso-2.webp"
    },
    {
      number: "03",
      title: "Explora plantillas predefinidas",
      description: "Explora nuestras plantillas predefinidas y elige la que mejor se adapte a tu estilo. Desde looks profesionales hasta creativos y divertidos. Descarga tu favorita al instante.",
      textLeft: true,
      image: "/pasos/foto-de-perfil-paso-3.webp"
    },
    {
      number: "04",
      title: "Edita si necesitas",
      description: "¿Quieres algo más personalizado? Accede a nuestro editor para cambiar fondos, ajustar sombras, añadir marcos o modificar colores hasta lograr el resultado perfecto.",
      textLeft: false,
      image: "/pasos/foto-de-perfil-paso-4.webp"
    }
  ];

  return (
    <section className="section-spacing">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <div style={{ marginBottom: 'calc(var(--section-spacing) * 0.8)' }}>
            <h2 className="text-h2 text-[#1F2937]" style={{ marginBottom: 'var(--body-spacing)' }}>
            Cómo crear tu foto de perfil en 4 pasos
            </h2>
            <p className="text-body text-[#6B7280] max-w-3xl" style={{ margin: 0 }}>
            Nuestro proceso está diseñado para ser intuitivo y rápido. En menos de 5 minutos tendrás una foto de perfil lista para usar en cualquier red social o documento profesional.
            </p>
          </div>

          <div>
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`flex flex-col ${step.textLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-12`}
                style={{ 
                  marginBottom: index === steps.length - 1 ? 0 : 'calc(var(--section-spacing) * 1.2)',
                  paddingBottom: index === steps.length - 1 ? 'var(--section-spacing)' : 0
                }}
              >
                {/* Text Content */}
                <div className="flex-1 lg:max-w-2xl">
                  <div className="flex items-center gap-4" style={{ marginBottom: 'var(--title-spacing)' }}>
                    <div className="w-12 h-12 bg-[#6B46C1] rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{step.number}</span>
                    </div>
                    <h3 className="text-h3 text-[#1F2937]" style={{ margin: 0 }}>
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-body text-[#6B7280] leading-relaxed" style={{ margin: 0 }}>
                    {step.description}
                  </p>
                </div>

                {/* Image */}
                <div className="flex-1 w-full max-w-lg">
                  <div className="relative w-full">
                    <Image
                      src={step.image}
                      alt={`${step.title} demonstration`}
                      className="w-full h-auto object-contain rounded-lg"
                      width={800}
                      height={600}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          
        </div>
      </div>
    </section>
  );
} 