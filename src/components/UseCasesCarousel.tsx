"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { Users, FileText, Mail, Share2, MessageCircle } from "lucide-react";
import Image from 'next/image';

// --- Types ---
interface StepImageProps {
  src: string
  alt: string
  className?: string
  style?: React.CSSProperties
}

interface Step {
  id: string
  name: string
  title: string
  description: string
  icon: React.ElementType
  image: string
}

// --- Constants ---
const TOTAL_STEPS = 5

const steps: readonly Step[] = [
  {
    id: "1",
    name: "Paso 1",
    title: "Redes Sociales",
    description: "Crea fotos de perfil profesionales para LinkedIn, Instagram, WhatsApp y todas tus redes sociales. Estilos creativos y dinámicos que reflejan tu personalidad y aumentan tu engagement.",
    icon: Share2,
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-redes-sociales.webp",
  },
  
  {
    id: "2",
    name: "Paso 2",
    title: "Chat y WhatsApp",
    description: "Destaca en tus conversaciones con una foto de perfil atractiva y profesional. Perfecta para WhatsApp, Telegram y otras plataformas de mensajería.",
    icon: MessageCircle,
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-whatssapp.webp",
  },
  {
    id: "3",
    name: "Paso 3", 
    title: "Equipos y Empresas",
    description: "Crea una imagen profesional y consistente para tu empresa. Ideal para páginas web corporativas, directorios de empleados y presentaciones de equipo.",
    icon: Users,
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-pagina-empresa.webp",
  },
  {
    id: "4",
    name: "Paso 4",
    title: "CV y Currículum",
    description: "Una foto profesional en tu currículum puede aumentar tus posibilidades de conseguir entrevistas. Genera confianza y demuestra tu atención al detalle desde el primer vistazo.",
    icon: FileText,
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-cv.webp",
  },
  {
    id: "5",
    name: "Paso 5",
    title: "Firmas de Email",
    description: "Añade una foto de perfil a tu firma de correo electrónico. Haz que cada email cause una primera impresión memorable y la gente te reconozca.",
    icon: Mail,
    image: "/casos-de-uso/foto-de-perfil-caso-de-uso-firma-de-correo.webp",
  },
]

const ANIMATION_PRESETS = {
  fadeInScale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: { type: "spring", stiffness: 300, damping: 25, mass: 0.5 },
  },
  slideInRight: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { type: "spring", stiffness: 300, damping: 25, mass: 0.5 },
  },
  slideInLeft: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
    transition: { type: "spring", stiffness: 300, damping: 25, mass: 0.5 },
  },
} as const

type AnimationPreset = keyof typeof ANIMATION_PRESETS

interface AnimatedStepImageProps extends StepImageProps {
  preset?: AnimationPreset
  delay?: number
}

// --- Hooks ---
function useNumberCycler(totalSteps: number = TOTAL_STEPS, interval: number = 5000) {
  const [currentNumber, setCurrentNumber] = useState(0);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setCurrentNumber((prev) => (prev + 1) % totalSteps);
    }, interval);

    return () => clearTimeout(timerId);
  }, [currentNumber, totalSteps, interval]);

  const setStep = useCallback((stepIndex: number) => {
      setCurrentNumber(stepIndex % totalSteps);
  }, [totalSteps]);

  return { currentNumber, setStep };
}

// --- Components ---
const StepImage = forwardRef<HTMLImageElement, StepImageProps>(
  ({ src, alt, className, style, ...props }, ref) => {
    return (
      <Image
        ref={ref}
        alt={alt}
        className={className}
        src={src}
        style={{ position: "absolute", userSelect: "none", maxWidth: "unset", ...style }}
        width={800}
        height={600}
        {...props}
      />
    )
  }
)
StepImage.displayName = "StepImage"

const MotionStepImage = motion(StepImage)

const AnimatedStepImage = ({ preset = "fadeInScale", delay = 0, ...props }: AnimatedStepImageProps) => {
  const presetConfig = ANIMATION_PRESETS[preset]
  return <MotionStepImage {...props} {...presetConfig} transition={{ ...presetConfig.transition, delay }} />
}

function FeatureCard({ children, step }: { children: React.ReactNode; step: number }) {
  const StepIcon = steps[step].icon

  return (
    <div className="card">
      <div className="grid lg:grid-cols-2 gap-8 items-center h-full">
        {/* Left side - Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="w-12 h-12 bg-[#6B46C1] rounded-lg flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <StepIcon size={24} className="text-white" />
            </motion.div>
            
            <motion.h3
              className="text-h3 text-[#1F2937]"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.3 }}
            >
              {steps[step].title}
            </motion.h3>
            
            <motion.p
              className="text-body text-[#6B7280] leading-relaxed"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              {steps[step].description}
            </motion.p>
          </motion.div>
        </AnimatePresence>

        {/* Right side - Image */}
        <div className="relative h-full min-h-[300px]">
          {children}
        </div>
      </div>
    </div>
  )
}

function BulletNav({ 
  totalSteps, 
  current, 
  onChange 
}: { 
  totalSteps: number; 
  current: number; 
  onChange: (index: number) => void; 
}) {
  return (
    <nav aria-label="Carousel Navigation" className="flex justify-center">
      <div className="flex gap-3">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const isActive = current === index;
          
          return (
            <button
              key={index}
              type="button"
              className={`
                w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B46C1]
                ${isActive 
                  ? "bg-[#6B46C1] w-10" 
                  : "bg-[#E5E7EB] hover:bg-[#6B46C1]/50"
                }
              `}
              onClick={() => onChange(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          );
        })}
      </div>
    </nav>
  );
}

const defaultClasses = {
  img: "rounded-lg border border-[#E5E7EB] shadow-lg",
  singleImg: "w-full h-full object-cover",
} as const

export default function UseCasesCarousel() {
  const { currentNumber: step, setStep } = useNumberCycler()
  
  const renderStepContent = () => {
    const currentStep = steps[step];
    return (
      <AnimatedStepImage 
        alt={currentStep.title} 
        className={`${defaultClasses.img} ${defaultClasses.singleImg}`} 
        src={currentStep.image} 
        preset="fadeInScale" 
      />
    );
  }

  return (
    <section className="section-spacing">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <h2 className="text-h2 text-[#1F2937] mb-8">
            Fotos de perfil para cada plataforma y ocasión
            </h2>
            <p className="text-body text-[#6B7280] max-w-3xl" style={{ margin: 0 }}>
            Tu foto de perfil es tu primera impresión. Descubre cómo una imagen profesional puede abrir puertas en diferentes contextos y plataformas.
            </p>
          </div>

          <div className="space-y-16">
            <FeatureCard step={step}>
              <AnimatePresence mode="wait">
                <motion.div 
                  key={step} 
                  {...ANIMATION_PRESETS.fadeInScale} 
                  className="w-full h-full absolute"
                >
                  {renderStepContent()}
                </motion.div>
              </AnimatePresence>
            </FeatureCard>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.3 }}
              className="pt-4"
            >
              <BulletNav current={step} onChange={setStep} totalSteps={TOTAL_STEPS} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
} 