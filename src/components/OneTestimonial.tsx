import Image from 'next/image';

interface TestimonialProps {
  quote: string;
  name: string;
  title?: string;
  imageUrl?: string;
}

export default function OneTestimonial({ 
  quote, 
  name, 
  title, 
  imageUrl = "/foto-perfil-testimonio.webp"
}: TestimonialProps) {
  return (
    <section className="section-spacing">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center py-16">
          {/* Quote */}
          <blockquote className="text-h3 text-[#101828] font-medium mb-12 leading-relaxed max-w-3xl mx-auto">
            &ldquo;{quote}&rdquo;
          </blockquote>
          
          {/* Profile Section */}
          <div className="flex flex-col items-center justify-center">
            {/* Profile Image */}
            <div className="relative w-16 h-16 mb-4">
              <Image
                src={imageUrl}
                alt={`${name} profile picture`}
                fill
                className="rounded-full object-cover"
                sizes="64px"
              />
            </div>
            
            {/* Name */}
            <div className="text-center">
              <h4 className="text-xl font-bold text-[#101828]">
                {name}
              </h4>
              {title && (
                <p className="text-small text-[#6B7280] mt-1" style={{ margin: 0 }}>
                  {title}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 