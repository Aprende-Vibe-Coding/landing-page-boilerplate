"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Users, FileText, Mail, Share2 } from "lucide-react";

const useCases = [
  {
    id: 1,
    icon: Share2,
    title: "Redes Sociales",
    description: "Crea fotos de perfil profesionales para LinkedIn, Instagram, Twitter y todas tus redes sociales. Destaca con una imagen única y profesional.",
    image: "/before-after.png",
  },
  {
    id: 2,
    icon: Users,
    title: "Equipos y Empresas",
    description: "Uniforme el aspecto profesional de tu equipo. Ideal para páginas web corporativas, directorios de empleados y materiales de marketing.",
    image: "/before-after.png",
  },
  {
    id: 3,
    icon: FileText,
    title: "CV y Currículum",
    description: "Mejora tu currículum con una foto de perfil profesional. Aumenta tus posibilidades de conseguir el trabajo que deseas.",
    image: "/before-after.png",
  },
  {
    id: 4,
    icon: Mail,
    title: "Firma de Email",
    description: "Añade una foto profesional a tu firma de correo electrónico. Haz que cada email cause una primera impresión memorable.",
    image: "/before-after.png",
  },
];

export default function UseCasesTabs() {
  const [currentUseCase, setCurrentUseCase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentUseCase((prev) => (prev + 1) % useCases.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleTabClick = (index: number) => {
    setCurrentUseCase(index);
  };

  const activeUseCase = useCases[currentUseCase];

  return (
    <section className="section-spacing">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <h2 className="text-h2 text-white mb-8">
              ¿Dónde Puedes Usar PFPMaker? (Tabs Version)
            </h2>
            <p className="text-body-large text-[#a1a1aa] max-w-3xl">
              Con PFPMaker puedes crear una foto de perfil profesional para cualquier medio, ya sea LinkedIn, CV, Instagram o cualquier plataforma en unos pocos clics.
            </p>
          </div>

          {/* Horizontal Tabs */}
          <div className="mb-12">
            <div className="flex flex-wrap gap-2 justify-center">
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                const isActive = currentUseCase === index;

                return (
                  <button
                    key={useCase.id}
                    onClick={() => handleTabClick(index)}
                    className={`
                      flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-300 relative overflow-hidden
                      ${
                        isActive
                          ? "bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/25"
                          : "bg-[#2a2a2a] text-[#a1a1aa] hover:bg-[#3a3a3a] hover:text-white border border-[#374151] hover:border-[#8B5CF6]/50"
                      }
                    `}
                  >
                    <Icon size={18} />
                    <span className="font-semibold whitespace-nowrap text-sm">
                      {useCase.title}
                    </span>
                    
                    {/* Active indicator with gradient */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#7c3aed] rounded-full -z-10"
                        transition={{ type: "spring", duration: 0.6, bounce: 0.2 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <motion.div
            key={currentUseCase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
          >
            {/* Left Side - Text Content */}
            <div className="space-y-6">
              <h3 className="text-h3 text-white">
                {activeUseCase.title}
              </h3>
              
              <p className="text-body text-[#a1a1aa] leading-relaxed text-lg">
                {activeUseCase.description}
              </p>
            </div>

            {/* Right Side - Image */}
            <div className="relative max-w-lg mx-auto lg:mx-0">
              <motion.div
                key={currentUseCase}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative aspect-[4/3] w-full"
              >
                <Image
                  src={activeUseCase.image}
                  alt={`${activeUseCase.title} demonstration`}
                  width={600}
                  height={450}
                  className="w-full h-full object-cover rounded-lg border border-[#374151]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
} 