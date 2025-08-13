import Image from 'next/image';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  imageUrl: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '¿Cómo quitar el fondo de una foto de perfil?',
    category: 'HERRAMIENTAS IA',
    categoryColor: 'tag-blue',
    imageUrl: '/media/blog/como-quitar-fondo-foto-perfil.png',
    slug: 'como-quitar-fondo-foto-perfil'
  },
  {
    id: '2',
    title: 'Cómo Crear la Foto de Perfil Perfecta para WhatsApp',
    category: 'FOTO DE PERFIL',
    categoryColor: 'tag-purple',
    imageUrl: '/media/blog/foto-de-perfil-para-whatsapp.png',
    slug: 'foto-de-perfil-para-whatssapp'
  },
  {
    id: '3',
    title: 'Cómo Crear una Foto de Perfil Profesional Sin Ser Fotógrafo',
    category: 'FOTO DE PERFIL',
    categoryColor: 'tag-purple',
    imageUrl: '/media/blog/como-crear-una-foto-de-perfil-profesional.png',
    slug: 'como-crear-una-foto-de-perfil-profesional'
  }
];

export default function BlogSection() {
  return (
    <section className="section-spacing">
      <div className="container">
        <div className="text-center">
          {/* Blog Badge */}
          <div className="inline-block" style={{ marginBottom: 'var(--title-spacing)' }}>
            <span className="tag tag-green">BLOG</span>
          </div>
          
          {/* Title */}
          <h2 className="text-h2 text-[#1F2937]">
          Inspirate con los mejores consejos sobre fotos de perfil
          </h2>
          
          {/* Subtitle */}
          <div className="flex justify-center">
            <p className="text-body text-[#6B7280] max-w-3xl text-center" style={{ marginBottom: 'var(--body-spacing)' }}>
            Descubre consejos, tendencias y mejores prácticas para crear fotos de perfil que realmente marquen la diferencia en tu presencia digital.         </p>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: 'var(--card-spacing)' }}>
          {blogPosts.map((post) => (
            <Link 
              key={post.id} 
              href={`/blog/${post.slug}`}
              className="group cursor-pointer"
            >
              <article className="bg-white rounded-xl overflow-hidden transition-all duration-300 hover:transform hover:scale-[1.02] h-full border border-[#E5E7EB] shadow-sm">
                {/* Image */}
                <div className="relative aspect-[1200/630] overflow-hidden">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110 rounded-t-xl"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                
                {/* Content */}
                <div style={{ paddingTop: 'var(--card-padding)', paddingLeft: 'var(--card-padding)', paddingRight: 'var(--card-padding)', paddingBottom: 'var(--title-spacing)' }}>
                  {/* Category Tag */}
                  <div style={{ marginBottom: 'var(--title-spacing)' }}>
                    <span className={`tag ${post.categoryColor}`}>
                      {post.category}
                    </span>
                  </div>
                  
                  {/* Title and Arrow */}
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="text-h3 text-[#1F2937] leading-tight group-hover:text-[#6B46C1] transition-colors duration-300 flex-1">
                      {post.title}
                    </h3>
                    
                    {/* Arrow Icon */}
                    <div className="flex-shrink-0 w-6 h-6 text-[#6B7280] group-hover:text-[#6B46C1] transition-colors duration-300 mt-1">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        strokeWidth={2} 
                        stroke="currentColor" 
                        className="w-6 h-6"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" 
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
} 