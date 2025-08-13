'use client';

import { useEffect } from 'react';

// Define the FAQ items
const faqItems = [
  {
    question: "¿Es realmente gratis crear una foto de perfil?",
    answer: "Sí, completamente gratis. Puedes crear, editar y descargar tu foto de perfil sin costo alguno, sin registro y sin marcas de agua. No hay trucos ni cargos ocultos."
  },
  {
    question: "¿Qué formatos de imagen acepta la plataforma?",
    answer: "Aceptamos los formatos más populares: JPG, PNG, WEBP y otros. El tamaño máximo recomendado es 5MB para garantizar un procesamiento rápido y eficiente."
  },
  {
    question: "¿Dónde puedo usar las fotos creadas con FotoPerfil.eu?",
    answer: "Nuestras fotos están optimizadas para LinkedIn, WhatsApp, Instagram, Facebook, TikTok y cualquier plataforma digital. Cada imagen se genera en la resolución perfecta para uso profesional."
  },
  {
    question: "¿Cómo funciona la eliminación de fondo con IA?",
    answer: "Nuestra inteligencia artificial analiza tu imagen y reconoce automáticamente tu figura, separándola del fondo con precisión profesional. Este proceso es instantáneo y funciona incluso con fondos complejos."
  },
  {
    question: "¿Puedo personalizar completamente mi foto de perfil?",
    answer: "Sí, tenemos dos opciones: plantillas predefinidas para resultados rápidos y un editor avanzado donde puedes cambiar fondos, ajustar colores, añadir marcos, modificar sombras y mucho más."
  },
  {
    question: "¿Es seguro subir mi imagen personal?",
    answer: "Absolutamente. Procesamos tu imagen en tu navegador de forma segura y la eliminamos automáticamente de nuestros servidores después de que descargas tu foto. No almacenamos ni compartimos tus imágenes personales."
  },

];

// Prepare the schema markup for SEO
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer,
    },
  })),
};

const FAQ = () => {
    // Add schema to the head of the document
    useEffect(() => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(faqSchema);
        document.head.appendChild(script);
        
        // Cleanup function to remove the script when component unmounts
        return () => {
            document.head.removeChild(script);
        };
    }, []);

    return (
        <section className="section-spacing" id="faq">
            <div className="container">
                <div className="bg-white rounded-xl border border-[#E5E7EB]" style={{ padding: '4rem' }}>
                    <div className="mb-16">
                        <h2 className="text-h2 text-[#101828] text-center">
                            Preguntas Frecuentes
                        </h2>
                        <div className="flex justify-center">
                            <p className="text-body text-[#6B7280] max-w-2xl text-center" style={{ margin: 0 }}>
                                Encuentra respuestas a las preguntas más comunes sobre nuestro generador de fotos de perfil con IA
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {faqItems.map((faq, index) => (
                            <div key={index} className="text-left">
                                <h3 className="text-h3 text-[#101828]">{faq.question}</h3>
                                <p className="text-[#6B7280] leading-relaxed" style={{ margin: 0 }}>{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ; 