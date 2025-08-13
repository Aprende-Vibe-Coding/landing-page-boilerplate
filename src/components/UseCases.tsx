"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Users, FileText, Mail, Share2 } from "lucide-react";

const useCases = [
  {
    id: 1,
    icon: Share2,
    title: "Redes Sociales",
    description: "Crea fotos de perfil profesionales para LinkedIn, Instagram, Twitter y todas tus redes sociales. Destaca con una imagen única y profesional.",
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-redes-sociales.webp",
  },
  {
    id: 2,
    icon: Users,
    title: "Equipos y Empresas",
    description: "Uniforme el aspecto profesional de tu equipo. Ideal para páginas web corporativas, directorios de empleados y materiales de marketing.",
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-pagina-empresa.webp",
  },
  {
    id: 3,
    icon: FileText,
    title: "CV y Currículum",
    description: "Mejora tu currículum con una foto de perfil profesional. Aumenta tus posibilidades de conseguir el trabajo que deseas.",
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-cv.webp",
  },
  {
    id: 4,
    icon: Mail,
    title: "Firma de Email",
    description: "Añade una foto profesional a tu firma de correo electrónico. Haz que cada email cause una primera impresión memorable.",
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-firma-de-correo.webp",
  },
];

export default function UseCases() {
  const [currentUseCase, setCurrentUseCase] = useState(0);
  const useCaseRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentUseCase((prev) => (prev + 1) % useCases.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const activeUseCaseElement = useCaseRefs.current[currentUseCase];
    const container = containerRef.current;

    if (activeUseCaseElement && container) {
      const containerRect = container.getBoundingClientRect();
      const elementRect = activeUseCaseElement.getBoundingClientRect();

      container.scrollTo({
        left:
          activeUseCaseElement.offsetLeft -
          (containerRect.width - elementRect.width) / 2,
        behavior: "smooth",
      });
    }
  }, [currentUseCase]);

  const handleUseCaseClick = (index: number) => {
    setCurrentUseCase(index);
  };

  return (
    <section className="section-spacing">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <h2 className="text-h2 text-white mb-8">
              ¿Dónde Puedes Usar PFPMaker?
            </h2>
            <p className="text-body-large text-[#a1a1aa] max-w-3xl">
              Con PFPMaker puedes crear una foto de perfil profesional para cualquier medio, ya sea LinkedIn, CV, Instagram o cualquier plataforma en unos pocos clics.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 lg:gap-16 gap-8 items-center">
            {/* Left Side - Use Cases with Progress Lines */}
            <div
              ref={containerRef}
              className="lg:space-y-8 md:space-x-6 lg:space-x-0 overflow-x-auto overflow-hidden lg:overflow-visible flex lg:flex lg:flex-col flex-row order-2 lg:order-1 pb-4 scroll-smooth"
            >
                            {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                const isActive = currentUseCase === index;

                return (
                  <div key={useCase.id}>
                    <div
                      ref={(el) => {
                        useCaseRefs.current[index] = el;
                      }}
                      className="relative cursor-pointer flex-shrink-0"
                      onClick={() => handleUseCaseClick(index)}
                    >
                      {/* Use Case Content */}
                      <div
                        className={`
                        flex lg:flex-row flex-col items-start space-x-4 p-4 max-w-sm md:max-w-sm lg:max-w-2xl transition-all duration-300 rounded-lg
                        ${
                          isActive
                            ? "bg-[#2a2a2a]"
                            : "hover:bg-[#2a2a2a]"
                        }
                      `}
                      >
                        {/* Icon */}
                        <div
                          className={`
                          p-3 rounded-lg transition-all duration-300 flex-shrink-0
                          ${
                            isActive
                              ? "bg-[#8B5CF6] text-white"
                              : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                          }
                        `}
                        >
                          <Icon size={24} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h3
                            className={`
                            text-h3 font-bold mb-2 transition-colors duration-300
                            ${
                              isActive
                                ? "text-white"
                                : "text-[#a1a1aa]"
                            }
                          `}
                          >
                            {useCase.title}
                          </h3>
                          <p
                            className={`
                            text-body transition-colors duration-300 mb-4
                            ${
                              isActive
                                ? "text-[#a1a1aa]"
                                : "text-[#71717a]"
                            }
                          `}
                          >
                          {useCase.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Divider line - show for all except last item */}
                    {index < useCases.length - 1 && (
                      <div className="flex justify-center my-6">
                        <div className="w-16 h-px bg-[#374151]"></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Side - Image Display */}
            <div className="relative order-1 lg:order-2 max-w-lg mx-auto">
              <motion.div
                key={currentUseCase}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative"
              >
                <Image
                  className="rounded-lg border border-[#374151]"
                  src={useCases[currentUseCase].image}
                  alt={useCases[currentUseCase].title}
                  width={600}
                  height={400}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 